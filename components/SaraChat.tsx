"use client";

import { useEffect, useRef, useState } from "react";
import { copy } from "@/lib/copy.mjs";
import { demoChrome, demoThreads, type DemoCard, type DemoLine } from "@/lib/demo.mjs";
import { entries } from "@/lib/knowledge.mjs";
import { packTurn } from "@/lib/turn.mjs";
import { useLang } from "@/components/Language";
import { HospitalCard, VaccineCard } from "@/components/DemoCards";
import { SaraMark } from "@/components/SaraMark";
import { useVoice, type VoiceState } from "@/components/useVoice";
import { DEFAULT_VOICE, voiceId } from "@/lib/voices.mjs";

type Turn = {
  id: number;
  from: "mother" | "sara";
  text: string;
  urgent: boolean;
  card?: DemoCard;
};

type Reply = {
  text?: string;
  urgent?: boolean;
  subsidized?: boolean;
  error?: string;
};

let turnId = 0;

const CHAR_MS = 16;

export function SaraChat({ scripted = false }: { scripted?: boolean }) {
  const { lang } = useLang();
  const text = copy[lang];
  const chrome = demoChrome(lang);
  const chats = demoThreads(lang);
  const [chat, setChat] = useState(chats[0]?.id ?? "fever");
  const [listOpen, setListOpen] = useState(false);
  const [draft, setDraft] = useState("");
  const [turns, setTurns] = useState<Turn[]>([]);
  const [waiting, setWaiting] = useState(false);
  const [owned, setOwned] = useState(false);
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
  }, [turns, waiting, draft]);

  useEffect(() => {
    if (!scripted || owned) return;
    const list = demoThreads(lang);
    const thread = list.find((item) => item.id === chat) ?? list[0];
    if (!thread) return;
    let cancelled = false;
    const timers: number[] = [];
    const later = (ms: number, run: () => void) => {
      timers.push(window.setTimeout(() => { if (!cancelled) run(); }, ms));
    };
    const play = () => {
      setTurns([]);
      setDraft("");
      setWaiting(false);
      let t = 500;
      for (const line of thread.lines) {
        t = scheduleLine(line, t, later, setDraft, setTurns, setWaiting);
      }
    };
    play();
    return () => {
      cancelled = true;
      for (const id of timers) window.clearTimeout(id);
    };
  }, [chat, lang, owned, scripted]);

  async function send(value: string) {
    const message = value.trim();
    if (!message || waiting) return;
    setOwned(true);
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
  const active = chats.find((item) => item.id === chat) ?? chats[0];

  function openChat(id: string) {
    setChat(id);
    setOwned(false);
    setListOpen(false);
    setTurns([]);
    setDraft("");
  }

  return (
    <div className={listOpen ? "sara-demo is-open" : "sara-demo"}>
      <aside className="sara-chats" aria-label={chrome.chats}>
        <p>{chrome.chats}</p>
        {chats.map((item) => (
          <button
            key={item.id}
            type="button"
            aria-current={item.id === active?.id ? "true" : undefined}
            onClick={() => openChat(item.id)}
          >
            <strong>{item.title}</strong>
            <span>{item.blurb}</span>
          </button>
        ))}
      </aside>
      <div className="sara-demo-main">
        <div className="sara-demo-top">
          <button
            className="sara-chats-toggle"
            type="button"
            aria-expanded={listOpen}
            aria-label={chrome.chats}
            onClick={() => setListOpen((open) => !open)}
          >
            {chrome.chats}
          </button>
          {calling ? (
            <div className="sara-live">
              <SaraMark size={30} awake />
              <button type="button" aria-pressed={voice.muted} onClick={voice.mute}>
                {voice.muted ? chrome.unmute : chrome.mute}
              </button>
              <button className="sara-hangup" type="button" onClick={voice.hangUp}>
                {text.voiceStop}
              </button>
            </div>
          ) : (
            <div className="sara-preview-bar">
              <SaraMark size={30} />
              <span className="sara-preview-name">Sara</span>
            </div>
          )}
        </div>
        <div className="sara-preview-thread" ref={threadRef} aria-live="polite">
          {turns.map((turn) =>
            turn.from === "mother" ? (
              <p className="sara-preview-user" lang={text.htmlLang} dir={text.dir} key={turn.id}>
                {turn.text}
              </p>
            ) : (
              <div className="sara-turn" key={turn.id}>
                <p
                  className={turn.urgent ? "sara-preview-agent urgent" : "sara-preview-agent"}
                  lang={text.htmlLang}
                  dir={text.dir}
                  role={turn.urgent ? "alert" : undefined}
                >
                  {turn.text}
                </p>
                {turn.card === "hospital" ? <HospitalCard lang={lang} /> : null}
                {turn.card === "vaccine" ? <VaccineCard lang={lang} /> : null}
              </div>
            ),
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
            onChange={(event) => {
              setOwned(true);
              setDraft(event.target.value);
            }}
            onFocus={() => setOwned(true)}
          />
          {ready ? (
            <button className="send" type="submit" aria-label={text.askButton}>
              <ArrowUp />
            </button>
          ) : (
            <button
              className={calling ? "mic on" : "mic"}
              type="button"
              aria-label={calling ? text.voiceStop : text.voiceStart}
              aria-pressed={calling}
              onClick={() => {
                setOwned(true);
                if (calling) voice.hangUp();
                else void voice.start();
              }}
            >
              <AudioLines />
            </button>
          )}
        </form>
        {heard || subsidized ? (
          <p className="sara-preview-note" aria-live="polite">
            {heard ?? text.subsidy}
          </p>
        ) : null}
      </div>
    </div>
  );
}

function scheduleLine(
  line: DemoLine,
  start: number,
  later: (ms: number, run: () => void) => void,
  setDraft: (value: string) => void,
  setTurns: (value: Turn[] | ((current: Turn[]) => Turn[])) => void,
  setWaiting: (value: boolean) => void,
): number {
  let t = start;
  if (line.from === "mother") {
    later(t, () => setDraft(""));
    for (let i = 1; i <= line.text.length; i += 1) {
      const chars = line.text.slice(0, i);
      later(t, () => setDraft(chars));
      t += CHAR_MS;
    }
    t += 360;
    const spoken = line.text;
    later(t, () => {
      setDraft("");
      setTurns((current) => [...current, { id: ++turnId, from: "mother", text: spoken, urgent: false }]);
    });
    return t + 240;
  }
  later(t, () => setWaiting(true));
  t += 700;
  const spoken = line.text;
  const urgent = Boolean(line.urgent);
  const card = line.card;
  later(t, () => {
    setWaiting(false);
    setTurns((current) => [...current, { id: ++turnId, from: "sara", text: "", urgent }]);
  });
  const words = spoken.split(/(\s+)/);
  let built = "";
  for (const word of words) {
    built += word;
    const shown = built;
    const done = shown === spoken;
    later(t, () => {
      setTurns((current) => {
        const next = current.slice();
        const last = next[next.length - 1];
        if (last?.from === "sara") {
          next[next.length - 1] = { ...last, text: shown, card: done ? card : undefined };
        }
        return next;
      });
    });
    t += 28;
  }
  return t + 900;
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

function AudioLines() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden>
      <path d="M4 10v4M8 7v10M12 4v16M16 7v10M20 10v4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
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
