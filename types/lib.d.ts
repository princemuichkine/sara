type SaraLang = "hassaniya" | "ar" | "fr" | "en";
type PackText = Record<SaraLang, string>;

declare module "@/lib/copy.mjs" {
  export const langs: SaraLang[];
  export const copy: Record<
    SaraLang,
    {
      htmlLang: string;
      dir: "rtl" | "ltr";
      langLabel: string;
      langName: string;
      banner: string;
      nav: Array<[string, string]>;
      kicker: string;
      title: string;
      lead: string;
      opening: string;
      askPlaceholder: string;
      askButton: string;
      examples: string[];
      answerLabel: string;
      journeyTitle: string;
      journeyLead: string;
      communeTitle: string;
      communeLead: string;
      aboutTitle: string;
      subsidy: string;
      free: string;
      working: string;
      mapNote: string;
      mapOpen: string;
      voiceStart: string;
      voiceStop: string;
      voiceConnecting: string;
      voiceLive: string;
      voiceOff: string;
      voiceDenied: string;
      copyright: string;
      docsLabel: string;
      languageLabel: string;
      homeTitle: string;
      homeLead: string;
      homePromise: string;
      homeTalk: string;
      previewUser: string;
      previewAgent: string;
      previewFollow: string;
      previewPlaceholder: string;
      docsKicker: string;
      docsIntro: string;
      docsPrevious: string;
      docsNext: string;
      docsBack: string;
      docsStart: string;
      docsBuild: string;
      docsCare: string;
      settingsLabel: string;
      voiceLabel: string;
    }
  >;
}

declare module "@/lib/knowledge.mjs" {
  export const entries: Array<{
    id: string;
    urgent: boolean;
    keywords: string[];
    title: PackText;
    body: PackText;
    source: string;
  }>;
}

declare module "@/lib/match.mjs" {
  export function normalize(input: string): string;
  export function answerQuestion(
    question: string,
    lang: SaraLang,
    entries: Array<{
      id: string;
      urgent: boolean;
      keywords: string[];
      title: PackText;
      body: PackText;
      source: string;
    }>,
  ): {
    id: string;
    urgent: boolean;
    title: string;
    body: string;
    source: string;
    matched: boolean;
  };
}

declare module "@/lib/agent.mjs" {
  export function saraReply(
    message: string,
    lang: SaraLang,
    entries: Array<{
      id: string;
      urgent: boolean;
      keywords: string[];
      title: PackText;
      body: PackText;
      source: string;
    }>,
  ): {
    id: string;
    urgent: boolean;
    title: string;
    body: string;
    source: string;
    matched: boolean;
  };
}

declare module "@/lib/journey.mjs" {
  export const stages: Array<{
    id: string;
    title: PackText;
    body: PackText;
  }>;
}

declare module "@/lib/about.mjs" {
  export const aboutBlocks: Array<{
    title: PackText;
    body: PackText;
  }>;
}

declare module "@/lib/prompt.mjs" {
  export function systemPrompt(lang: SaraLang, entries: unknown[], notes?: unknown[]): string;
  export function voicePrompt(lang: SaraLang, entries: unknown[], notes?: unknown[]): string;
}

declare module "@/lib/voices.mjs" {
  export const VOICES: Array<{ id: string; name: string }>;
  export const DEFAULT_VOICE: string;
  export function voiceId(value: unknown): string;
}

declare module "@/lib/fetch-sources.mjs" {
  export function fetchAllowlist(): Promise<unknown[]>;
  export function reviewedExcerpts(): Promise<Array<{ url: string; excerpt: string; reviewed: boolean }>>;
}

declare module "@/lib/reply.mjs" {
  export function cleanMessages(
    value: unknown,
  ): Array<{ role: "user" | "assistant"; content: string }> | null;
  export function answerTurn(
    lang: SaraLang,
    messages: Array<{ role: "user" | "assistant"; content: string }>,
  ): Promise<{
    text: string;
    urgent: boolean;
    source: string;
    subsidized: boolean;
    engine: string;
  }>;
}

declare module "@/lib/whatsapp.mjs" {
  export function handleKapsoWebhook(
    request: Request,
    options?: {
      defer?: (work: () => void | Promise<void>) => void;
    },
  ): Promise<Response>;
}

declare module "@/lib/turn.mjs" {
  export function packTurn(
    message: string,
    lang: SaraLang,
    entries: unknown[],
  ): {
    text: string;
    urgent: boolean;
    source: string;
    subsidized: boolean;
    engine: string;
  };
}

declare module "@/lib/demo.mjs" {
  export type DemoCard = "hospital" | "vaccine";
  export type DemoLine = {
    from: "mother" | "sara";
    text: string;
    urgent?: boolean;
    card?: DemoCard;
  };
  export type DemoThread = {
    id: string;
    title: string;
    blurb: string;
    lines: DemoLine[];
  };
  export function demoThreads(lang: SaraLang): DemoThread[];
  export function demoChrome(lang: SaraLang): {
    chats: string;
    mute: string;
    unmute: string;
    open: string;
  };
  export function hospitalCopy(lang: SaraLang): {
    kicker: string;
    lead: string;
    route: string;
    call: string;
    places: Array<{
      name: string;
      place: string;
      note: string;
      href: string;
      tel: string;
      phone: string;
      lat: number;
      lng: number;
    }>;
  };
  export function vaccineCopy(lang: SaraLang): {
    kicker: string;
    name: string;
    plain: string;
    covers: Array<[string, string]>;
    earlierKicker: string;
    earlier: Array<[string, string]>;
    foot: string;
  };
}

declare module "@/lib/legal.mjs" {
  export const legal: Record<
    SaraLang,
    {
      privacy: { title: string; sections: Array<{ heading: string; body: string }> };
      terms: { title: string; sections: Array<{ heading: string; body: string }> };
    }
  >;
}
