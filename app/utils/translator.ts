// app/utils/translator.ts
export async function translateText(text: string, targetLanguage: string) {
  // Replace 'YOUR_KEY' with your actual Google Cloud Translation API Key
  const API_KEY = 'AIzaSyAnEcciH_h76_VRsGO4gcdDqj0wmiorUK8';
  try {
    const response = await fetch(
      `https://translation.googleapis.com/language/translate/v2?key=${API_KEY}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ q: text, target: targetLanguage }),
      }
    );
    const data = await response.json();
    return data.data.translations[0].translatedText;
  } catch (error) {
    console.error("Translation error:", error);
    return text;
  }
}