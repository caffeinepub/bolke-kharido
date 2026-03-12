import { useCallback, useRef, useState } from "react";
import type { Lang } from "../context/AppContext";

const SR =
  (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

export function useVoiceSearch(lang: Lang) {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [error, setError] = useState<string | null>(null);
  const recRef = useRef<any>(null);

  const isSupported = !!SR;

  const startListening = useCallback(
    (onResult: (text: string) => void) => {
      if (!SR) {
        setError("Voice not supported");
        return;
      }
      if (recRef.current) {
        recRef.current.abort();
      }
      const rec = new SR();
      rec.lang = lang === "hi" ? "hi-IN" : "en-IN";
      rec.interimResults = true;
      rec.maxAlternatives = 1;

      rec.onstart = () => {
        setIsListening(true);
        setTranscript("");
        setError(null);
      };
      rec.onresult = (e: any) => {
        const t = Array.from(e.results)
          .map((r: any) => r[0].transcript)
          .join("");
        setTranscript(t);
        if (e.results[e.results.length - 1].isFinal) {
          onResult(t);
        }
      };
      rec.onerror = (e: any) => {
        setError(e.error);
        setIsListening(false);
      };
      rec.onend = () => {
        setIsListening(false);
      };

      recRef.current = rec;
      rec.start();
    },
    [lang],
  );

  const stopListening = useCallback(() => {
    if (recRef.current) {
      recRef.current.stop();
    }
    setIsListening(false);
  }, []);

  return {
    isListening,
    transcript,
    error,
    isSupported,
    startListening,
    stopListening,
  };
}

export function useTTS() {
  const isSupported = "speechSynthesis" in window;

  const speak = useCallback(
    (text: string, lang: Lang) => {
      if (!isSupported) return;
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = lang === "hi" ? "hi-IN" : "en-IN";
      u.rate = 0.9;
      window.speechSynthesis.speak(u);
    },
    [isSupported],
  );

  const cancel = useCallback(() => {
    if (isSupported) window.speechSynthesis.cancel();
  }, [isSupported]);

  return { speak, cancel, isSupported };
}

export function playDing() {
  try {
    const ctx = new AudioContext();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.type = "sine";
    osc.frequency.setValueAtTime(880, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(440, ctx.currentTime + 0.3);
    gain.gain.setValueAtTime(0.4, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.4);
    osc.start(ctx.currentTime);
    osc.stop(ctx.currentTime + 0.4);
    setTimeout(() => ctx.close(), 600);
  } catch {
    // AudioContext not supported
  }
}
