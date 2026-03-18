import { Injectable, signal, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

export type Themes = 'light' | 'dark';

@Injectable({
  providedIn: 'root',
})
export class ThemeService {

  private platformId = inject(PLATFORM_ID);
  private isBrowser = isPlatformBrowser(this.platformId);

  private theme = signal<Themes>('light');
  currentTheme = this.theme.asReadonly();

  constructor() {

    // Only run in browser
    if (this.isBrowser) {
      const savedTheme = localStorage.getItem('theme') as Themes | null;

      if (savedTheme) {
        this.setTheme(savedTheme);
      }
    }
  }

  setTheme(theme: Themes) {
    this.theme.set(theme);

    if (this.isBrowser) {
      document.documentElement.setAttribute('data-theme', theme);
      localStorage.setItem('theme', theme);
    }
  }
}