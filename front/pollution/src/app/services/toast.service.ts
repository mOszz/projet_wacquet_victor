import { Injectable, signal } from '@angular/core';

const DISPLAY_MS = 2500;

/** Short, discreet notification shown at the bottom of the screen (rendered by App). */
@Injectable({ providedIn: 'root' })
export class ToastService {
  readonly message = signal<string | null>(null);
  private timer?: ReturnType<typeof setTimeout>;

  show(message: string): void {
    clearTimeout(this.timer);
    this.message.set(message);
    this.timer = setTimeout(() => this.message.set(null), DISPLAY_MS);
  }
}
