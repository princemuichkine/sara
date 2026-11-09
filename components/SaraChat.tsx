"use client";

import { useEffect, useRef, useState } from "react";
import { copy } from "@/lib/copy.mjs";
import { entries } from "@/lib/knowledge.mjs";
import { packTurn } from "@/lib/turn.mjs";
import { useLang } from "@/components/Language";
import { SaraMark } from "@/components/SaraMark";
import { useVoice, type VoiceState } from "@/components/useVoice";
import { DEFAULT_VOICE, voiceId } from "@/lib/voices.mjs";

type Turn = {
  id: number;
  from: "mother" | "sara";
  text: string;
  urgent: boolean;
};

type Reply = {
  text?: string;
  urgent?: boolean;
  subsidized?: boolean;
  error?: string;
};

let turnId = 0;

export function SaraChat() {
  const { lang } = useLang();
  const text = copy[lang];
  const [draft, setDraft] = useState("");
  const [turns, setTurns] = useState<Turn[]>([]);
  const [waiting, setWaiting] = useState(false);
  const [subsidized, setSubsidized] = useState(false);
  const threadRef = useRef<HTMLDivElement>(null);
  const [chosen, setChosen] = useState(DEFAULT_VOICE);
  useEffect(() => {
    const sync = () => {
      const stored = window.localStorage.getItem("sara-voice");
      if (stored) setChosen(voiceId(stored));
    };
    sync();
    window.addEventListener("sara-voice", sync);
    return () => window.removeEventListener("sara-voice", sync);
  }, []);
  const voice = useVoice(lang, chosen, (from, said) => {
    setSubsidized(true);
    const added: Turn[] = [{ id: ++turnId, from, text: said, urgent: false }];
    if (from === "mother") {
      const grounded = packTurn(said, lang, entries);
      if (grounded.urgent) {
        added.push({ id: ++turnId, from: "sara", text: grounded.text, urgent: true });
      }
    }
    setTurns((current) => [...current, ...added]);
  });
  const calling = voice.state === "connecting" || voice.state === "live";

  useEffect(() => {
    threadRef.current?.scrollTo({ top: threadRef.current.scrollHeight });
  }, [turns, waiting]);

  async function send(value: string) {
    const message = value.trim();
    if (!message || waiting) return;
    const history = [...turns, { id: ++turnId, from: "mother" as const, text: message, urgent: false }];
    setTurns(history);
    setDraft("");
    setWaiting(true);
    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          lang,
          messages: history.map((turn) => ({
            role: turn.from === "mother" ? "user" : "assistant",
            content: turn.text,
          })),
        }),
      });
      const payload = (await response.json()) as Reply;
      const reply = payload.text?.trim();
      if (!response.ok || !reply) {
        setTurns((current) => [
          ...current,
          { id: ++turnId, from: "sara", text: text.opening, urgent: false },
        ]);
        return;
      }
      setSubsidized(Boolean(payload.subsidized));
      setTurns((current) => [
        ...current,
        { id: ++turnId, from: "sara", text: reply, urgent: Boolean(payload.urgent) },
      ]);
    } catch {
      setTurns((current) => [
        ...current,
        { id: ++turnId, from: "sara", text: text.opening, urgent: false },
      ]);
    } finally {
      setWaiting(false);
    }
  }

  const ready = draft.trim().length > 0 && !waiting;

  const heard = voiceLine(voice.state, text);

  return (
    <>
      <div className="sara-preview-bar">
        <SaraMark size={32} awake={voice.state === "live" || voice.state === "connecting"} />
        SARA
      </div>
      <div className="sara-preview-thread" ref={threadRef} aria-live="polite">
        {turns.length === 0 && !waiting ? (
          <>
            <p className="sara-preview-user" lang={text.htmlLang} dir={text.dir}>
              {text.previewUser}
            </p>
            <p className="sara-preview-agent" lang={text.htmlLang} dir={text.dir}>
              {text.previewAgent}
            </p>
          </>
        ) : (
          turns.map((turn) =>
            turn.from === "mother" ? (
              <p className="sara-preview-user" lang={text.htmlLang} dir={text.dir} key={turn.id}>
                {turn.text}
              </p>
            ) : (
              <p
                className={turn.urgent ? "sara-preview-agent urgent" : "sara-preview-agent"}
                lang={text.htmlLang}
                dir={text.dir}
                key={turn.id}
                role={turn.urgent ? "alert" : undefined}
              >
                {turn.text}
              </p>
            ),
          )
        )}
        {waiting ? (
          <p className="working">
            <span className="dots" aria-hidden>
              <i />
              <i />
              <i />
            </span>
            {text.working}
          </p>
        ) : null}
      </div>
      <form
        className="sara-preview-composer"
        onSubmit={(event) => {
          event.preventDefault();
          void send(draft);
        }}
      >
        <input
          id="sara-draft"
          name="message"
          aria-label={text.askPlaceholder}
          value={draft}
          placeholder={text.previewPlaceholder}
          maxLength={2000}
          onChange={(event) => setDraft(event.target.value)}
        />
        <div className="composer-actions">
          <button
            className={calling ? "mic on" : "mic"}
            type="button"
            aria-label={calling ? text.voiceStop : text.voiceStart}
            aria-pressed={calling}
            onClick={() => (calling ? voice.hangUp() : void voice.start())}
          >
            <Mic />
          </button>
          <button className="send" type="submit" aria-label={text.askButton} disabled={!ready}>
            <ArrowUp />
          </button>
        </div>
      </form>
      {heard || subsidized ? (
        <p className="sara-preview-note" aria-live="polite">
          {heard ?? text.subsidy}
        </p>
      ) : null}
    </>
  );
}

function voiceLine(state: VoiceState, text: (typeof copy)[keyof typeof copy]) {
  switch (state) {
    case "idle":
      return null;
    case "connecting":
      return text.voiceConnecting;
    case "live":
      return text.voiceLive;
    case "off":
      return text.voiceOff;
    case "denied":
      return text.voiceDenied;
    default: {
      const unhandled: never = state;
      return unhandled;
    }
  }
}

function Mic() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden>
      <rect x="9" y="3" width="6" height="11" rx="3" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function ArrowUp() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden>
      <path d="M12 19V6M6.5 11.5 12 6l5.5 5.5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
