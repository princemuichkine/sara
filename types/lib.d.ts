type HappyLang = "hassaniya" | "ar" | "fr" | "en";
type PackText = Record<HappyLang, string>;

declare module "@/lib/copy.mjs" {
  export const langs: HappyLang[];
  export const copy: Record<
    HappyLang,
    {
      htmlLang: string;
      dir: "rtl" | "ltr";
      langLabel: string;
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
    lang: HappyLang,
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
  export function happyReply(
    message: string,
    lang: HappyLang,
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
  export function systemPrompt(lang: HappyLang, entries: unknown[], notes?: unknown[]): string;
  export function voicePrompt(lang: HappyLang, entries: unknown[], notes?: unknown[]): string;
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

declare module "@/lib/turn.mjs" {
  export function packTurn(
    message: string,
    lang: HappyLang,
    entries: unknown[],
  ): {
    text: string;
    urgent: boolean;
    source: string;
    subsidized: boolean;
    engine: string;
  };
}

declare module "@/lib/legal.mjs" {
  export const legal: Record<
    HappyLang,
    {
      privacy: { title: string; sections: Array<{ heading: string; body: string }> };
      terms: { title: string; sections: Array<{ heading: string; body: string }> };
    }
  >;
}
