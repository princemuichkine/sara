"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { Lang } from "@/components/Language";

export type VoiceState = "idle" | "connecting" | "live" | "off" | "denied";

type Heard = (from: "mother" | "sara", text: string) => void;

type ServerEvent = {
  type?: string;
  transcript?: string;
};

export function useVoice(lang: Lang, voice: string, onHeard: Heard) {
  const [state, setState] = useState<VoiceState>("idle");
  const [muted, setMuted] = useState(false);
  const peer = useRef<RTCPeerConnection | null>(null);
  const mic = useRef<MediaStream | null>(null);
  const speaker = useRef<HTMLAudioElement | null>(null);
  const heard = useRef(onHeard);
  useEffect(() => {
    heard.current = onHeard;
  });

  const stop = useCallback(() => {
    peer.current?.close();
    peer.current = null;
    mic.current?.getTracks().forEach((track) => track.stop());
    mic.current = null;
    if (speaker.current) speaker.current.srcObject = null;
  }, []);

  const hangUp = useCallback(() => {
    stop();
    setMuted(false);
    setState("idle");
  }, [stop]);

  const mute = useCallback(() => {
    setMuted((current) => {
      const next = !current;
      mic.current?.getAudioTracks().forEach((track) => {
        track.enabled = !next;
      });
      return next;
    });
  }, []);

  const start = useCallback(async () => {
    if (peer.current) return;
    setState("connecting");
    try {
      const tokenResponse = await fetch("/api/realtime", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ lang, voice }),
      });
      if (!tokenResponse.ok) {
        setState("off");
        return;
      }
      const { value } = (await tokenResponse.json()) as { value?: string };
      if (!value) {
        setState("off");
        return;
      }

      let stream: MediaStream;
      try {
        stream = await navigator.mediaDevices.getUserMedia({
          audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true },
        });
      } catch {
        setState("denied");
        return;
      }
      mic.current = stream;

      const connection = new RTCPeerConnection();
      peer.current = connection;
      speaker.current ??= document.createElement("audio");
      speaker.current.autoplay = true;
      connection.ontrack = (event) => {
        if (speaker.current) speaker.current.srcObject = event.streams[0] ?? null;
      };
      stream.getAudioTracks().forEach((track) => connection.addTrack(track, stream));

      const events = connection.createDataChannel("oai-events");
      events.onmessage = (message) => {
        let event: ServerEvent;
        try {
          event = JSON.parse(String(message.data)) as ServerEvent;
        } catch {
          return;
        }
        const said = event.transcript?.trim();
        if (!said) return;
        if (event.type === "conversation.item.input_audio_transcription.completed") {
          heard.current("mother", said);
        } else if (event.type === "response.output_audio_transcript.done") {
          heard.current("sara", said);
        }
      };
      connection.onconnectionstatechange = () => {
        if (connection.connectionState === "failed" || connection.connectionState === "closed") {
          stop();
          setState("idle");
        }
      };

      const offer = await connection.createOffer();
      await connection.setLocalDescription(offer);
      const answer = await fetch("https://api.openai.com/v1/realtime/calls", {
        method: "POST",
        body: offer.sdp,
        headers: {
          Authorization: `Bearer ${value}`,
          "Content-Type": "application/sdp",
        },
      });
      if (!answer.ok) {
        stop();
        setState("off");
        return;
      }
      await connection.setRemoteDescription({ type: "answer", sdp: await answer.text() });
      setState("live");
    } catch {
      stop();
      setState("off");
    }
  }, [lang, voice, stop]);

  useEffect(() => stop, [stop]);

  useEffect(() => {
    if (peer.current) hangUp();
  }, [lang, voice, hangUp]);

  return { state, start, hangUp, muted, mute };
}
