const API_KEY = "AIzaSyAnEcciH_h76_VRsGO4gcdDqj0wmiorUK8"; // Ensure Cloud Translation & TTS APIs are ENABLED

// ADDED 'export' to fix the Build Error
export async function translateText(text: string, targetLang: string) {
  try {
    const response = await fetch(
      `https://translation.googleapis.com/language/translate/v2?key=${API_KEY}`,
      {
        method: "POST",
        body: JSON.stringify({ q: text, target: targetLang }),
      }
    );
    const result = await response.json();
    return result.data.translations[0].translatedText;
  } catch (error) {
    console.error("Translation Error:", error);
    return text;
  }
}

// Fixed for Hindi/Telugu audio using Google Cloud TTS
export async function speakText(text: string, langCode: string) {
  try {
    const response = await fetch(
      `https://texttospeech.googleapis.com/v1/text:synthesize?key=${API_KEY}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          input: { text: text.substring(0, 4900) }, 
          voice: { languageCode: langCode, ssmlGender: "NEUTRAL" },
          audioConfig: { audioEncoding: "MP3" },
        }),
      }
    );
    const result = await response.json();
    if (result.audioContent) {
      const audio = new Audio(`data:audio/mp3;base64,${result.audioContent}`);
      await audio.play();
      return audio;
    } else {
      // Log specific error if API is not enabled in Console
      console.error("Speech API Error:", result.error);
    }
  } catch (error) {
    console.error("Speech Error:", error);
  }
}