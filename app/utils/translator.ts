export type SpeechController = {
  pause: () => void;
  resume: () => void;
  currentTime: number;
  onended: (() => void) | null;
  onerror: (() => void) | null;
  play: () => Promise<void>;
};

export async function translateText(text: string, targetLang: string) {
  // Since we are hardcoding templates in the components,
  // this function just returns the text to prevent errors.
  return text;
}

export async function speakText(text: string, langCode: string): Promise<SpeechController | null> {
  if (typeof window !== "undefined" && window.speechSynthesis) {
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    const voiceMap: { [key: string]: string } = { te: "te-IN", hi: "hi-IN", en: "en-IN" };
    utterance.lang = voiceMap[langCode] || langCode;

    const controller: SpeechController = {
      pause: () => window.speechSynthesis.pause(),
      resume: () => window.speechSynthesis.resume(),
      currentTime: 0,
      onended: null,
      onerror: null,
      play: async () => {
        if (window.speechSynthesis.paused) window.speechSynthesis.resume();
      },
    };

    utterance.onend = () => controller.onended?.();
    utterance.onerror = () => controller.onerror?.();
    window.speechSynthesis.speak(utterance);

    return controller;
  }
  return null;
}
