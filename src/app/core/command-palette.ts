import { Component, Injector, computed, inject, linkedSignal, signal } from '@angular/core';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { PROJECTS } from '../../content/projects';

interface Entry {
  label: string;
  hint: string;
  words: string;
  path: string;
  fragment?: string;
}

const ENTRIES: Entry[] = [
  ...PROJECTS.map((p) => ({
    label: p.name,
    hint: 'Project',
    words: `${p.tagline} ${p.stack.join(' ')}`,
    path: `/work/${p.slug}`,
  })),
  { label: 'Home', hint: 'Page', words: 'start about', path: '/' },
  { label: 'All work', hint: 'Page', words: 'projects', path: '/work' },
  {
    label: 'Experience',
    hint: 'Section',
    words: 'jobs warner bros discovery clarivate',
    path: '/',
    fragment: 'experience',
  },
  {
    label: 'Contact',
    hint: 'Section',
    words: 'email linkedin github hire',
    path: '/',
    fragment: 'contact',
  },
  { label: 'Resume', hint: 'Page', words: 'cv skills education', path: '/resume' },
  {
    label: 'How this site is built',
    hint: 'Page',
    words: 'colophon angular material accessibility',
    path: '/colophon',
  },
];

/** Ctrl+K search. Focus stays in the input; arrows move the highlighted option. */
@Component({
  selector: 'app-command-palette',
  template: `
    <input
      type="text"
      role="combobox"
      aria-expanded="true"
      aria-controls="palette-list"
      aria-autocomplete="list"
      aria-label="Search projects and pages"
      placeholder="Search projects and pages"
      autocomplete="off"
      spellcheck="false"
      [attr.aria-activedescendant]="results().length ? 'palette-' + active() : null"
      [value]="query()"
      (input)="query.set($any($event.target).value)"
      (keydown)="onKey($event)"
    />
    <ul id="palette-list" role="listbox" aria-label="Results">
      @for (entry of results(); track entry.label) {
        <li
          role="option"
          [id]="'palette-' + $index"
          [attr.aria-selected]="$index === active()"
          (click)="go(entry)"
          (mousemove)="active.set($index)"
        >
          <span>{{ entry.label }}</span><span class="hint">{{ entry.hint }}</span>
        </li>
      }
    </ul>
    <p role="status">
      @if (!results().length) {
        Nothing matches “{{ query() }}”. Try a tool, like Angular or MongoDB.
      }
    </p>
  `,
  styles: `
    :host {
      display: flex;
      flex-direction: column;
      max-height: 70vh;
      padding: 1rem;
    }
    input {
      width: 100%;
      min-height: 3.5rem;
      padding: 0 1.4rem;
      border: 2px solid var(--mat-sys-outline);
      border-radius: 99px;
      background: var(--bg);
      font-size: 1.0625rem;
    }
    ul {
      margin-top: 0.75rem;
      overflow-y: auto;
    }
    li {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 1rem;
      min-height: 3rem;
      padding: 0.5rem 1.2rem;
      border-radius: 99px;
      cursor: pointer;
    }
    li[aria-selected='true'] {
      background: var(--field);
      color: var(--on-field);
    }
    .hint {
      font-size: 0.875rem;
    }
    p:empty {
      display: none;
    }
    p {
      padding: 0 1.2rem;
    }
  `,
})
export class CommandPalette {
  private readonly router = inject(Router);
  private readonly dialog = inject(MatDialogRef<CommandPalette>);

  protected readonly query = signal('');
  protected readonly results = computed(() => {
    const words = this.query().toLowerCase().split(/\s+/).filter(Boolean);
    return ENTRIES.filter((entry) => {
      const text = `${entry.label} ${entry.hint} ${entry.words}`.toLowerCase();
      return words.every((word) => text.includes(word));
    });
  });
  protected readonly active = linkedSignal({ source: this.results, computation: () => 0 });

  protected onKey(event: KeyboardEvent) {
    const count = this.results().length;
    if (!count) return;
    const move = { ArrowDown: 1, ArrowUp: -1 }[event.key];
    if (move) {
      event.preventDefault();
      this.active.update((i) => (i + move + count) % count);
      document.getElementById(`palette-${this.active()}`)?.scrollIntoView?.({ block: 'nearest' });
    } else if (event.key === 'Enter') {
      event.preventDefault();
      this.go(this.results()[this.active()]);
    }
  }

  protected go(entry: Entry) {
    this.dialog.close();
    this.router.navigate([entry.path], { fragment: entry.fragment });
  }
}

export function openCommandPalette(injector: Injector) {
  const dialog = injector.get(MatDialog);
  if (dialog.openDialogs.length) return;
  dialog.open(CommandPalette, {
    ariaLabel: 'Search this site',
    width: '36rem',
    maxWidth: 'calc(100vw - 2rem)',
    position: { top: '12vh' },
    autoFocus: 'input',
  });
}
