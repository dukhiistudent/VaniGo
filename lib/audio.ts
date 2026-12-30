"use client";

import voice from "@/content/voice.json";
import { clipId, spoken } from "@/lib/sanskrit";

const clips = new Set<string>(voice);
const MUTE_KEY = "vanigo-muted";

export type Sfx = "tap" | "correct" | "wrong" | "finish" | "match" | "combo" | "start" | "unlock";

const loaded = new Map<string, HTMLAudioElement>();
let speaking: HTMLAudioElement | null = null;

const load = (src: string) => {
  let a = loaded.get(src);
  if (!a) {
    a = new Audio(src);
    a.preload = "auto";
    loaded.set(src, a);
  }
  return a;
};

export const isMuted = () => {
  try { return localStorage.getItem(MUTE_KEY) === "1"; } catch { return false; }
};
export const setMuted = (muted: boolean) => {
  try { localStorage.setItem(MUTE_KEY, muted ? "1" : "0"); } catch { /* private browsing */ }
};

export const sfx = (name: Sfx) => {
  if (typeof window === "undefined" || isMuted()) return;
  const a = load(`/sfx/${name}.mp3`);
  a.currentTime = 0;
  void a.play().catch(() => undefined);
};
export const preloadSfx = () => (["tap", "correct", "wrong", "finish", "match", "combo"] as const).forEach((n) => load(`/sfx/${n}.mp3`));

export const hasClip = (text: string) => clips.has(clipId(text));

const deviceVoice = (): SpeechSynthesisVoice | undefined => {
  if (typeof speechSynthesis === "undefined") return undefined;
  const all = speechSynthesis.getVoices();
  return all.find((v) => /^sa\b/i.test(v.lang)) ?? all.find((v) => /^hi\b/i.test(v.lang));
};
export const canSay = (text: string) => hasClip(text) || !!deviceVoice();

export const stopSpeaking = () => {
  speaking?.pause();
  speaking = null;
  if (typeof speechSynthesis !== "undefined") speechSynthesis.cancel();
};

/** Say a Sanskrit text. Resolves when it ends, or at once if it can't play. */
export const say = (text: string, slow = false): Promise<void> => {
  if (typeof window === "undefined") return Promise.resolve();
  stopSpeaking();
  const id = clipId(text);
  if (clips.has(id)) {
    const a = load(`/voice/${id}.mp3`);
    a.currentTime = 0;
    a.playbackRate = slow ? 0.65 : 1;
    speaking = a;
    return new Promise((resolve) => {
      const end = () => { a.removeEventListener("ended", end); a.removeEventListener("pause", end); resolve(); };
      a.addEventListener("ended", end);
      a.addEventListener("pause", end);
      a.play().catch(end);
    });
  }
  const v = deviceVoice();
  if (!v) return Promise.resolve();
  return new Promise((resolve) => {
    const u = new SpeechSynthesisUtterance(spoken(text));
    u.voice = v;
    u.lang = v.lang;
    u.rate = slow ? 0.5 : 0.85;
    u.onend = () => resolve();
    u.onerror = () => resolve();
    speechSynthesis.speak(u);
  });
};
