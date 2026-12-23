import { isPlatformBrowser } from '@angular/common';
import { DOCUMENT, Injectable, PLATFORM_ID, computed, inject, signal } from '@angular/core';

export type Theme = 'system' | 'light' | 'dark';
export type Palette = 'marigold' | 'rose' | 'aqua' | 'leaf';

export const PALETTES: { id: Palette; label: string; swatch: string }[] = [
  { id: 'marigold', label: 'Marigold', swatch: '#ffba26' },
  { id: 'rose', label: 'Rose', swatch: '#ffb1c7' },
  { id: 'aqua', label: 'Aqua', swatch: '#49d8f0' },
  { id: 'leaf', label: 'Leaf', swatch: '#91db28' },
];

interface Look {
  theme?: Theme;
  palette?: Palette;
  motion?: 'reduce';
}

/**
 * Theme, colour and motion. The choices live as data attributes on <html>, and
 * the CSS tokens do the rest. index.html applies saved choices before first paint.
 */
@Injectable({ providedIn: 'root' })
export class Appearance {
  private readonly document = inject(DOCUMENT);
  private readonly browser = isPlatformBrowser(inject(PLATFORM_ID));
  private readonly systemReduce = signal(false);

  readonly theme = signal<Theme>('system');
  readonly palette = signal<Palette>('marigold');
  readonly motionOff = signal(false);
  readonly reduceMotion = computed(() => this.motionOff() || this.systemReduce());

  constructor() {
    if (!this.browser) return;
    const look = this.read();
    if (look.theme) this.theme.set(look.theme);
    if (look.palette) this.palette.set(look.palette);
    this.motionOff.set(look.motion === 'reduce');

    const query = this.document.defaultView?.matchMedia?.('(prefers-reduced-motion: reduce)');
    this.systemReduce.set(query?.matches ?? false);
    query?.addEventListener('change', (event) => this.systemReduce.set(event.matches));
  }

  setTheme(theme: Theme) {
    this.theme.set(theme);
    this.apply();
  }

  setPalette(palette: Palette) {
    this.palette.set(palette);
    this.apply();
  }

  setMotionOff(off: boolean) {
    this.motionOff.set(off);
    this.apply();
  }

  private apply() {
    const look: Look = {
      theme: this.theme() === 'system' ? undefined : this.theme(),
      palette: this.palette() === 'marigold' ? undefined : this.palette(),
      motion: this.motionOff() ? 'reduce' : undefined,
    };
    const root = this.document.documentElement;
    for (const key of ['theme', 'palette', 'motion'] as const) {
      const value = look[key];
      if (value) root.dataset[key] = value;
      else delete root.dataset[key];
    }
    try {
      localStorage.setItem('look', JSON.stringify(look));
    } catch {
      // Private windows can refuse storage. The choice then lasts for this visit.
    }
  }

  private read(): Look {
    try {
      const look = JSON.parse(localStorage.getItem('look') ?? '{}') as Look;
      return {
        theme: look.theme === 'light' || look.theme === 'dark' ? look.theme : undefined,
        palette: PALETTES.find((p) => p.id === look.palette)?.id,
        motion: look.motion === 'reduce' ? 'reduce' : undefined,
      };
    } catch {
      return {};
    }
  }
}
