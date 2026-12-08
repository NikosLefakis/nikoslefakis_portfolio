"use client";
import { useCallback, useEffect, useRef, useState } from "react";

// The Web Speech API is not in TypeScript's DOM lib, so only the parts we use are declared.
interface SpeechResultEvent {
  resultIndex: number;
  results: ArrayLike<{ isFinal: boolean; 0: { transcript: string } }>;
}
interface SpeechRecognitionLike {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  onresult: ((e: SpeechResultEvent) => void) | null;
  onerror: ((e: { error: string }) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}
type SpeechRecognitionCtor = new () => SpeechRecognitionLike;

const SPEECH_LANG: Record<string, string> = { en: "en-US", el: "el-GR" };
const PERMISSION_ERRORS = ["not-allowed", "service-not-allowed"];

function getRecognitionCtor(): SpeechRecognitionCtor | undefined {
  const w = window as unknown as {
    SpeechRecognition?: SpeechRecognitionCtor;
    webkitSpeechRecognition?: SpeechRecognitionCtor;
  };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition;
}

interface Options {
  language: string;
  onText: (text: string) => void;
  onDenied?: () => void;
}

/** Voice dictation through the browser's speech recognition. `supported` is false where the browser has none (e.g. Firefox). */
export function useDictation({ language, onText, onDenied }: Options) {
  const [supported, setSupported] = useState(false);
  const [listening, setListening] = useState(false);
  const recognition = useRef<SpeechRecognitionLike | null>(null);
  // Kept in refs so the recognition callbacks always call the latest handlers.
  const onTextRef = useRef(onText);
  const onDeniedRef = useRef(onDenied);
  useEffect(() => {
    onTextRef.current = onText;
    onDeniedRef.current = onDenied;
  });

  useEffect(() => {
    // Support is only known in the browser; the first render must match the server HTML.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setSupported(getRecognitionCtor() !== undefined);
    return () => recognition.current?.stop();
  }, []);

  const stop = useCallback(() => recognition.current?.stop(), []);

  const start = useCallback(() => {
    const Ctor = getRecognitionCtor();
    if (!Ctor) return;
    const r = new Ctor();
    r.lang = SPEECH_LANG[language] ?? "en-US";
    r.continuous = true;
    r.interimResults = false;
    r.onresult = (e) => {
      for (let i = e.resultIndex; i < e.results.length; i++) {
        if (e.results[i].isFinal) onTextRef.current(e.results[i][0].transcript.trim());
      }
    };
    r.onerror = (e) => {
      if (PERMISSION_ERRORS.includes(e.error)) onDeniedRef.current?.();
    };
    r.onend = () => {
      setListening(false);
      recognition.current = null;
    };
    recognition.current = r;
    r.start();
    setListening(true);
  }, [language]);

  const toggle = useCallback(() => (recognition.current ? stop() : start()), [start, stop]);

  return { supported, listening, toggle };
}
