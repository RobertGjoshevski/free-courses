import { useState, useEffect, useCallback } from 'react';

/**
 * Finds a genuine Macedonian TTS voice installed on the device.
 * Strictly checks `lang.toLowerCase().startsWith('mk')` and NEVER
 * substitutes another Slavic or unrelated language.
 */
export function getMacedonianVoice(): SpeechSynthesisVoice | null {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return null;
  }
  try {
    const voices = window.speechSynthesis.getVoices();
    const match = voices.find((v) => v.lang.toLowerCase().startsWith('mk'));
    return match ?? null;
  } catch {
    return null;
  }
}

export function hasMacedonianVoice(): boolean {
  return getMacedonianVoice() !== null;
}

/**
 * Speaks Macedonian text ONLY if a real `mk*` voice exists on this device.
 * Returns `true` if audio playback was triggered, `false` otherwise.
 */
export function speakMacedonian(text: string): boolean {
  const trimmed = text.trim();
  if (!trimmed) return false;
  const voice = getMacedonianVoice();
  if (!voice) return false;

  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(trimmed);
    utterance.voice = voice;
    utterance.lang = voice.lang;
    utterance.rate = 0.9;
    window.speechSynthesis.speak(utterance);
    return true;
  } catch {
    return false;
  }
}

export function useMacedonianVoice() {
  const [voice, setVoice] = useState<SpeechSynthesisVoice | null>(() => getMacedonianVoice());

  useEffect(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      return;
    }

    const refresh = () => {
      setVoice(getMacedonianVoice());
    };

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

  const speak = useCallback((text: string): boolean => {
    return speakMacedonian(text);
  }, []);

  return {
    available: voice !== null,
    voiceName: voice?.name ?? null,
    voiceLang: voice?.lang ?? null,
    speak,
  };
}
