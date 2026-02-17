// app/utils/translator.ts

/** * Replace with your actual Google Cloud API Key.
 * Ensure 'Cloud Translation API' and 'Cloud Text-to-Speech API' are enabled.
 */
const API_KEY = "AIzaSyAJz7HvqclZpryvx9M554Igxkr-TkXxgHQ"; 

/**
 * Translates a given text string into the target language.
 * Uses the Google Cloud Translation V2 API.
 */
export async function translateText(text: string, targetLang: string): Promise<string> {
  if (!text || targetLang === 'en') return text;

  try {
    const response = await fetch(
      `https://translation.googleapis.com/language/translate/v2?key=${API_KEY}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          q: text,
          target: targetLang,
        }),
      }
    );

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.error?.message || "Translation API returned an error");
    }

    // Returns the translated text
    return result.data.translations[0].translatedText;
  } catch (error) {
    console.error("Translation Utility Error:", error);
    return text; // Return original text as fallback
  }
}

/**
 * Converts text to speech and returns the HTMLAudioElement for playback control.
 * Uses the Google Cloud Text-to-Speech V1 API.
 */
// app/utils/translator.ts
export async function speakText(text: string, langCode: string) {
  if (typeof window !== "undefined" && window.speechSynthesis) {
    // Cancel any existing speech
    window.speechSynthesis.cancel();
    
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = langCode; // Sets te-IN, hi-IN, or en-IN
    utterance.rate = 0.9;      // Slightly slower for legal clarity
    
    window.speechSynthesis.speak(utterance);
    
    // Return a dummy object so your Draft page logic doesn't crash
    return { 
      pause: () => window.speechSynthesis.pause(),
      play: () => window.speechSynthesis.resume() 
    };
  }
  return null;
}