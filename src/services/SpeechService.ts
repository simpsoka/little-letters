class SpeechService {
  private synth: SpeechSynthesis;

  constructor() {
    this.synth = window.speechSynthesis;
  }

  speak(text: string) {
    if (this.synth.speaking) {
      console.error('SpeechSynthesis.speak() already in progress.');
      return;
    }
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.onend = () => {
      console.log('SpeechSynthesisUtterance.onend');
    };
    utterance.onerror = (event) => {
      console.error('SpeechSynthesisUtterance.onerror', event);
    };
    this.synth.speak(utterance);
  }
}

export const speechService = new SpeechService();
