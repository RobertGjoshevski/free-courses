import { useState, useEffect, useCallback } from 'react';

/**
 * Finds a genuine Indonesian (`id-ID` / `id*`) TTS voice installed on the device.
 * Most Android/iOS/desktop browsers ship with Indonesian voices!
 * Never fakes Balinese with an unrelated language voice.
 */
export function getIndonesianVoice(): SpeechSynthesisVoice | null {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return null;
  }
  try {
    const voices = window.speechSynthesis.getVoices();
    const match = voices.find((v) => v.lang.toLowerCase().startsWith('id'));
    return match ?? null;
  } catch {
    return null;
  }
}

export function hasIndonesianVoice(): boolean {
  return getIndonesianVoice() !== null;
}

/**
 * Speaks Bahasa Indonesia text ONLY if a real `id*` voice exists on this device.
 * Returns `true` if audio playback started, `false` otherwise.
 */
export function speakIndonesian(text: string): boolean {
  const trimmed = text.trim();
  if (!trimmed) return false;
  const voice = getIndonesianVoice();
  if (!voice) return false;

  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(trimmed);
    utterance.voice = voice;
    utterance.lang = voice.lang;
    utterance.rate = 0.92;
    window.speechSynthesis.speak(utterance);
    return true;
  } catch {
    return false;
  }
}

export function useIndonesianVoice() {
  const [voice, setVoice] = useState<SpeechSynthesisVoice | null>(() => getIndonesianVoice());

  useEffect(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      return;
    }

    const refresh = () => setVoice(getIndonesianVoice());
    refresh();

    const synth = window.speechSynthesis;
    if (typeof synth.addEventListener === 'function') {
      synth.addEventListener('voiceschanged', refresh);
      return () => synth.removeEventListener('voiceschanged', refresh);
    }

    const prevHandler = synth.onvoiceschanged;
    synth.onvoiceschanged = refresh;
    return () => {
      synth.onvoiceschanged = prevHandler;
    };
  }, []);

  const speak = useCallback((text: string): boolean => speakIndonesian(text), []);

  return {
    available: voice !== null,
    voiceName: voice?.name ?? null,
    voiceLang: voice?.lang ?? null,
    speak,
  };
}
