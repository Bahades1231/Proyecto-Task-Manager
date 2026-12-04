import { Injectable, effect, signal } from '@angular/core';

const THEME_KEY = 'darkMode';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  readonly darkMode = signal<boolean>(this.load());

  constructor() {
    effect(() => {
      const isDark = this.darkMode();
      document.body.classList.toggle('dark', isDark);
      localStorage.setItem(THEME_KEY, JSON.stringify(isDark));
    });
  }

  toggle(): void {
    this.darkMode.update(v => !v);
  }

  private load(): boolean {
    try {
      return JSON.parse(localStorage.getItem(THEME_KEY) ?? 'false');
    } catch {
      return false;
    }
  }
}