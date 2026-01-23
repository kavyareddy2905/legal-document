// app/utils/translator.ts

/** * Replace with your actual Google Cloud API Key.
 * Ensure 'Cloud Translation API' and 'Cloud Text-to-Speech API' are enabled.
 */
const API_KEY = "YOUR_GOOGLE_CLOUD_API_KEY_HERE"; 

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
export async function speakText(text: string, langCode: string): Promise<HTMLAudioElement | null> {
  if (!text) return null;

  try {
    const response = await fetch(
      `https://texttospeech.googleapis.com/v1/text:synthesize?key=${API_KEY}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          input: { text },
          voice: { languageCode: langCode, ssmlGender: "NEUTRAL" },
          audioConfig: { audioEncoding: "MP3" },
        }),
      }
    );

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.error?.message || "Text-to-Speech API returned an error");
    }

    // Create audio object from base64 string
    const audio = new Audio(`data:audio/mp3;base64,${result.audioContent}`);
    
    // Start playback immediately
    await audio.play();
    
    // Returning the object allows the UI to call .pause() or .stop()
    return audio;
  } catch (error) {
    console.error("Speech Utility Error:", error);
    return null;
  }
}