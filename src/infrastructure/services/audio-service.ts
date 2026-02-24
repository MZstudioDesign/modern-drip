export class AudioService {
  private audio: HTMLAudioElement | null = null;
  private fadeInterval: ReturnType<typeof setInterval> | null = null;

  constructor(src?: string) {
    if (typeof window !== "undefined" && src) {
      this.audio = new Audio(src);
      this.audio.loop = true;
      this.audio.volume = 0;
    }
  }

  async fadeIn(durationMs: number = 2000): Promise<void> {
    if (!this.audio) return;

    try {
      await this.audio.play();
    } catch {
      return;
    }

    const targetVolume = 0.3;
    const steps = 20;
    const stepTime = durationMs / steps;
    const volumeStep = targetVolume / steps;
    let currentStep = 0;

    this.clearFade();
    this.fadeInterval = setInterval(() => {
      currentStep++;
      if (this.audio) {
        this.audio.volume = Math.min(volumeStep * currentStep, targetVolume);
      }
      if (currentStep >= steps) {
        this.clearFade();
      }
    }, stepTime);
  }

  fadeOut(durationMs: number = 2000): void {
    if (!this.audio) return;

    const startVolume = this.audio.volume;
    const steps = 20;
    const stepTime = durationMs / steps;
    const volumeStep = startVolume / steps;
    let currentStep = 0;

    this.clearFade();
    this.fadeInterval = setInterval(() => {
      currentStep++;
      if (this.audio) {
        this.audio.volume = Math.max(startVolume - volumeStep * currentStep, 0);
      }
      if (currentStep >= steps) {
        this.clearFade();
        this.audio?.pause();
      }
    }, stepTime);
  }

  private clearFade(): void {
    if (this.fadeInterval) {
      clearInterval(this.fadeInterval);
      this.fadeInterval = null;
    }
  }

  destroy(): void {
    this.clearFade();
    if (this.audio) {
      this.audio.pause();
      this.audio.src = "";
      this.audio = null;
    }
  }
}
