// No more API Keys needed! 

// 1. Hardcoded Translation Fallback
export async function translateText(text: string, targetLang: string) {
  // Since we are hardcoding templates in the components, 
  // this function just returns the text to prevent errors.
  return text; 
}

// 2. Free Browser-Native Text-to-Speech
export async function speakText(text: string, langCode: string) {
  if (typeof window !== "undefined" && window.speechSynthesis) {
    window.speechSynthesis.cancel(); // Stop any current voice
    
    const utterance = new SpeechSynthesisUtterance(text);
    // Map to local system voices (Free and never expires)
    const voiceMap: { [key: string]: string } = { te: 'te-IN', hi: 'hi-IN', en: 'en-IN' };
    utterance.lang = voiceMap[langCode] || langCode; 
    
    window.speechSynthesis.speak(utterance);
    
    // Return a mock object to keep the "Stop" button logic working
    return {
      pause: () => window.speechSynthesis.pause(),
      resume: () => window.speechSynthesis.resume(),
      currentTime: 0
    };
  }
  return null;
}