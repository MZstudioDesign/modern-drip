export class HapticService {
  static isSupported(): boolean {
    return typeof navigator !== "undefined" && "vibrate" in navigator;
  }

  static startSignal(): void {
    if (!this.isSupported()) return;
    navigator.vibrate([100, 50, 60, 50, 100, 50, 60]);
  }

  static stepTransition(): void {
    if (!this.isSupported()) return;
    navigator.vibrate([80, 80, 80]);
  }

  static subtleBreath(): void {
    if (!this.isSupported()) return;
    navigator.vibrate([30]);
  }

  static bloomEnd(): void {
    if (!this.isSupported()) return;
    navigator.vibrate([100, 60, 100]);
  }

  static complete(): void {
    if (!this.isSupported()) return;
    navigator.vibrate([50, 30, 50, 30, 80, 50, 120]);
  }
}
