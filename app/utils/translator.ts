const API_KEY = "AIzaSyAnEcciH_h76_VRsGO4gcdDqj0wmiorUK8";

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

export async function speakText(text: string, langCode: string) {
  try {
    const response = await fetch(
      `https://texttospeech.googleapis.com/v1/text:synthesize?key=${API_KEY}`,
      {
        method: "POST",
        body: JSON.stringify({
          input: { text },
          voice: { languageCode: langCode, ssmlGender: "NEUTRAL" },
          audioConfig: { audioEncoding: "MP3" },
        }),
      }
    );
    const result = await response.json();
    const audio = new Audio(`data:audio/mp3;base64,${result.audioContent}`);
    audio.play();
    return audio;
  } catch (error) {
    console.error("Speech Error:", error);
  }
}