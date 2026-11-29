import { useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Linking,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { StatusBar } from "expo-status-bar";
import * as SplashScreen from "expo-splash-screen";
import { SafeAreaProvider, SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import { askSara } from "./api";
import { copy } from "./copy";
import { SaraMark } from "./Mark";
import { isLang, LANGS, type ChatMessage, type Lang } from "./protocol";

SplashScreen.preventAutoHideAsync().catch(() => undefined);

type Turn = {
  id: string;
  from: "mother" | "sara";
  text: string;
  urgent: boolean;
};

const LANG_KEY = "sara-lang";
const TURNS_KEY = "sara-turns";
const SITE = "https://sara.mr";

let turnSeq = 0;

function nextId() {
  turnSeq += 1;
  return `${Date.now()}-${turnSeq}`;
}

function storedTurns(value: string | null): Turn[] {
  if (!value) return [];
  try {
    const parsed: unknown = JSON.parse(value);
    if (!Array.isArray(parsed)) return [];
    const turns: Turn[] = [];
    for (const item of parsed) {
      if (!item || typeof item !== "object") continue;
      const row = item as { id?: unknown; from?: unknown; text?: unknown; urgent?: unknown };
      if ((row.from !== "mother" && row.from !== "sara") || typeof row.text !== "string" || typeof row.id !== "string") {
        continue;
      }
      turns.push({ id: row.id, from: row.from, text: row.text, urgent: row.urgent === true });
    }
    return turns;
  } catch {
    return [];
  }
}

function toMessages(turns: Turn[]): ChatMessage[] {
  return turns.map((turn) => ({
    role: turn.from === "mother" ? "user" : "assistant",
    content: turn.text,
  }));
}

export function App() {
  return (
    <SafeAreaProvider>
      <Chat />
    </SafeAreaProvider>
  );
}

function Chat() {
  const [lang, setLang] = useState<Lang>("fr");
  const [turns, setTurns] = useState<Turn[]>([]);
  const [draft, setDraft] = useState("");
  const [waiting, setWaiting] = useState(false);
  const [notice, setNotice] = useState<"slow" | "bad" | null>(null);
  const [subsidized, setSubsidized] = useState(false);
  const [ready, setReady] = useState(false);
  const thread = useRef<ScrollView>(null);
  const insets = useSafeAreaInsets();
  const text = copy[lang];
  const noticeText = notice === "slow" ? text.slow : notice === "bad" ? text.fail : null;

  useEffect(() => {
    let cancelled = false;
    void (async () => {
      try {
        const [storedLang, stored] = await Promise.all([
          AsyncStorage.getItem(LANG_KEY),
          AsyncStorage.getItem(TURNS_KEY),
        ]);
        if (cancelled) return;
        if (storedLang && isLang(storedLang)) setLang(storedLang);
        const restored = storedTurns(stored);
        setTurns(restored);
        setSubsidized(restored.some((turn) => turn.from === "sara"));
      } finally {
        if (!cancelled) setReady(true);
        SplashScreen.hideAsync().catch(() => undefined);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!ready) return;
    void AsyncStorage.setItem(LANG_KEY, lang);
  }, [lang, ready]);

  useEffect(() => {
    if (!ready) return;
    void AsyncStorage.setItem(TURNS_KEY, JSON.stringify(turns));
  }, [turns, ready]);

  useEffect(() => {
    thread.current?.scrollToEnd({ animated: true });
  }, [turns, waiting]);

  async function send(value: string) {
    const message = value.trim();
    if (!message || waiting) return;
    const history = [...turns, { id: nextId(), from: "mother" as const, text: message, urgent: false }];
    setTurns(history);
    setDraft("");
    setNotice(null);
    setWaiting(true);
    try {
      const result = await askSara(lang, toMessages(history));
      if (!result.ok) {
        setNotice(result.error);
        return;
      }
      setSubsidized(result.reply.subsidized);
      setTurns((current) => [
        ...current,
        { id: nextId(), from: "sara", text: result.reply.text, urgent: result.reply.urgent },
      ]);
    } catch {
      setNotice("bad");
    } finally {
      setWaiting(false);
    }
  }

  function clearChat() {
    setTurns([]);
    setDraft("");
    setNotice(null);
    setSubsidized(false);
    setWaiting(false);
  }

  const readyToSend = draft.trim().length > 0 && !waiting;

  return (
    <SafeAreaView style={styles.screen} edges={["top", "left", "right"]}>
      <StatusBar style="dark" />
      <KeyboardAvoidingView style={styles.screen} behavior="padding">
        <View style={[styles.column, { direction: text.dir }]}>
          <Text style={styles.banner}>{text.banner}</Text>
          <View style={styles.header}>
            <SaraMark size={32} />
            <Text style={styles.name}>Sara</Text>
            <Pressable accessibilityRole="button" onPress={clearChat} style={styles.textButton}>
              <Text style={styles.textButtonLabel}>{text.newChat}</Text>
            </Pressable>
          </View>
          <View style={styles.langs}>
            {LANGS.map((item) => {
              const selected = item === lang;
              return (
                <Pressable
                  key={item}
                  accessibilityRole="button"
                  accessibilityState={{ selected }}
                  onPress={() => setLang(item)}
                  style={[styles.lang, selected ? styles.langOn : null]}
                >
                  <Text style={[styles.langLabel, selected ? styles.langLabelOn : null]}>{copy[item].langLabel}</Text>
                </Pressable>
              );
            })}
          </View>
          <ScrollView
            ref={thread}
            contentContainerStyle={styles.thread}
            keyboardShouldPersistTaps="handled"
          >
            {turns.length === 0 ? (
              <View style={styles.empty}>
                <SaraMark size={88} />
                <Text style={styles.opening}>{text.opening}</Text>
                <View style={styles.chips}>
                  {text.examples.map((example) => (
                    <Pressable
                      key={example}
                      accessibilityRole="button"
                      onPress={() => void send(example)}
                      style={styles.chip}
                    >
                      <Text style={styles.chipLabel}>{example}</Text>
                    </Pressable>
                  ))}
                </View>
              </View>
            ) : null}
            {turns.map((turn) =>
              turn.from === "mother" ? (
                <View key={turn.id} style={styles.userBubble}>
                  <Text style={styles.userText}>{turn.text}</Text>
                </View>
              ) : (
                <View key={turn.id} style={[styles.saraBubble, turn.urgent ? styles.urgent : null]}>
                  <Text style={[styles.saraText, turn.urgent ? styles.urgentText : null]}>{turn.text}</Text>
                </View>
              ),
            )}
            {waiting ? (
              <View style={styles.working}>
                <ActivityIndicator color="#0e5c4c" />
                <Text style={styles.workingLabel}>{text.working}</Text>
              </View>
            ) : null}
          </ScrollView>
          <View style={styles.composer}>
            <TextInput
              value={draft}
              onChangeText={setDraft}
              placeholder={text.placeholder}
              placeholderTextColor="#6b5e52"
              style={[styles.input, { writingDirection: text.dir, textAlign: text.dir === "rtl" ? "right" : "left" }]}
              maxLength={2000}
              multiline
              editable={!waiting}
              accessibilityLabel={text.placeholder}
            />
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={text.send}
              disabled={!readyToSend}
              onPress={() => void send(draft)}
              style={[styles.send, readyToSend ? styles.sendOn : null]}
            >
              <Text style={[styles.sendLabel, readyToSend ? styles.sendLabelOn : null]}>↑</Text>
            </Pressable>
          </View>
          {noticeText || subsidized ? <Text style={styles.note}>{noticeText ?? text.subsidy}</Text> : null}
          <View style={[styles.legal, { paddingBottom: Math.max(insets.bottom, 10) }]}>
            <Pressable accessibilityRole="link" onPress={() => void Linking.openURL(`${SITE}/privacy`)}>
              <Text style={styles.legalLabel}>{text.privacy}</Text>
            </Pressable>
            <Text style={styles.legalDot}>·</Text>
            <Pressable accessibilityRole="link" onPress={() => void Linking.openURL(`${SITE}/terms`)}>
              <Text style={styles.legalLabel}>{text.terms}</Text>
            </Pressable>
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#f3ecdf" },
  column: { flex: 1 },
  banner: {
    backgroundColor: "#f4e2b6",
    color: "#241c16",
    borderBottomWidth: 1,
    borderBottomColor: "#e2cd96",
    textAlign: "center",
    fontSize: 12,
    lineHeight: 16,
    paddingVertical: 6,
    paddingHorizontal: 18,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingHorizontal: 18,
    paddingTop: 12,
  },
  name: { flex: 1, color: "#241c16", fontSize: 17, lineHeight: 22, fontWeight: "600" },
  textButton: { paddingVertical: 6, paddingHorizontal: 2 },
  textButtonLabel: { color: "#0e5c4c", fontSize: 15, lineHeight: 20 },
  langs: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 6,
    paddingHorizontal: 18,
    paddingTop: 10,
  },
  lang: {
    borderWidth: 1,
    borderColor: "#e3d5c4",
    borderRadius: 999,
    paddingVertical: 4,
    paddingHorizontal: 10,
    backgroundColor: "transparent",
  },
  langOn: { backgroundColor: "#241c16", borderColor: "#241c16" },
  langLabel: { color: "#241c16", fontSize: 13, lineHeight: 17 },
  langLabelOn: { color: "#f3ecdf" },
  thread: { paddingHorizontal: 18, paddingTop: 16, paddingBottom: 12, gap: 12 },
  empty: { alignItems: "center", gap: 14, paddingTop: 28, paddingBottom: 8 },
  opening: { color: "#241c16", fontSize: 17, lineHeight: 22, textAlign: "center" },
  chips: { gap: 8, alignSelf: "stretch" },
  chip: {
    backgroundColor: "#fffaf3",
    borderWidth: 1,
    borderColor: "#e3d5c4",
    borderRadius: 16,
    paddingVertical: 12,
    paddingHorizontal: 14,
  },
  chipLabel: { color: "#241c16", fontSize: 15, lineHeight: 20 },
  userBubble: {
    alignSelf: "flex-end",
    maxWidth: "78%",
    backgroundColor: "#0e5c4c",
    borderRadius: 16,
    paddingVertical: 10,
    paddingHorizontal: 15,
  },
  userText: { color: "#fffaf3", fontSize: 17, lineHeight: 22 },
  saraBubble: {
    alignSelf: "flex-start",
    maxWidth: "92%",
    backgroundColor: "#fffaf3",
    borderWidth: 1,
    borderColor: "#e3d5c4",
    borderRadius: 16,
    paddingVertical: 10,
    paddingHorizontal: 15,
  },
  saraText: { color: "#241c16", fontSize: 17, lineHeight: 22 },
  urgent: { backgroundColor: "#f6e3da", borderColor: "#e7cfc4" },
  urgentText: { color: "#6e2618" },
  working: { flexDirection: "row", alignItems: "center", gap: 8, paddingVertical: 4 },
  workingLabel: { color: "#6b5e52", fontSize: 15, lineHeight: 20 },
  composer: {
    flexDirection: "row",
    alignItems: "flex-end",
    gap: 8,
    marginHorizontal: 12,
    marginBottom: 8,
    paddingLeft: 16,
    paddingRight: 6,
    paddingVertical: 6,
    backgroundColor: "#fffaf3",
    borderWidth: 1,
    borderColor: "#e3d5c4",
    borderRadius: 22,
  },
  input: {
    flex: 1,
    color: "#241c16",
    fontSize: 17,
    lineHeight: 22,
    maxHeight: 120,
    paddingVertical: 8,
  },
  send: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#e3d5c4",
  },
  sendOn: { backgroundColor: "#0e5c4c" },
  sendLabel: { color: "#6b5e52", fontSize: 18, lineHeight: 22 },
  sendLabelOn: { color: "#fffaf3" },
  note: {
    color: "#6b5e52",
    fontSize: 13,
    lineHeight: 17,
    textAlign: "center",
    paddingHorizontal: 18,
    paddingBottom: 4,
  },
  legal: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
    paddingBottom: 10,
  },
  legalLabel: { color: "#0e5c4c", fontSize: 13, lineHeight: 17 },
  legalDot: { color: "#6b5e52", fontSize: 13 },
});
