import { TestBed } from '@angular/core/testing';
import { Router, TitleStrategy, provideRouter, withComponentInputBinding } from '@angular/router';
import axe from 'axe-core';
import { PROJECTS } from '../content/projects';
import { App } from './app';
import { routes } from './app.routes';
import { PageMeta } from './core/page-meta';

const pause = (ms = 0) => new Promise((resolve) => setTimeout(resolve, ms));

async function open(url: string) {
  document.documentElement.lang = 'en';
  // jsdom has none of these; the pages only need them to exist.
  globalThis.matchMedia ??= ((query: string) => ({
    matches: false,
    media: query,
    addEventListener() {},
    removeEventListener() {},
    addListener() {},
    removeListener() {},
  })) as never;
  globalThis.IntersectionObserver ??= class {
    observe() {}
    unobserve() {}
    disconnect() {}
  } as never;
  window.scrollTo = () => {};

  TestBed.configureTestingModule({
    providers: [
      provideRouter(routes, withComponentInputBinding()),
      { provide: TitleStrategy, useExisting: PageMeta },
    ],
  });
  const fixture = TestBed.createComponent(App);
  document.body.appendChild(fixture.nativeElement);
  await TestBed.inject(Router).navigateByUrl(url);
  await fixture.whenStable();
  return fixture;
}

const button = (name: string | RegExp) => {
  const found = [...document.querySelectorAll('button')].find((b) => {
    const label = b.getAttribute('aria-label') ?? b.textContent!.trim();
    return typeof name === 'string' ? label === name : name.test(label);
  });
  if (!found) throw new Error(`No button called ${name}`);
  return found;
};

afterEach(() => {
  document.body.innerHTML = '';
  localStorage.clear();
  for (const key of ['theme', 'palette', 'motion']) delete document.documentElement.dataset[key];
});

describe('every page', () => {
  const urls = [
    '/',
    '/work',
    ...PROJECTS.map((p) => `/work/${p.slug}`),
    '/resume',
    '/colophon',
    '/no-such-page',
  ];

  it.each(urls)('%s has one h1, a title and no accessibility violations', async (url) => {
    const fixture = await open(url);
    expect(fixture.nativeElement.querySelectorAll('h1')).toHaveLength(1);
    expect(document.title).toContain('Utkarsh Kumar');
    // Colour needs a real layout engine, so contrast is checked on its own.
    const { violations } = await axe.run(document.body, {
      rules: { 'color-contrast': { enabled: false } },
    });
    expect(violations.map((v) => `${v.id}: ${v.nodes[0].html}`)).toEqual([]);
  });

  it('shows the not found page for a project that does not exist', async () => {
    const fixture = await open('/work/nope');
    expect(fixture.nativeElement.querySelector('h1').textContent).toContain(
      'There is no page here',
    );
  });

  it('never shows a phone number', async () => {
    for (const url of ['/', '/resume']) {
      const fixture = await open(url);
      expect(fixture.nativeElement.textContent).not.toMatch(/\+91|\d{10}/);
      TestBed.resetTestingModule();
    }
  });
});

describe('keyboard and controls', () => {
  it('opens search with Ctrl+K, moves with the arrows and goes with Enter', async () => {
    await open('/');
    document.dispatchEvent(
      new KeyboardEvent('keydown', { key: 'k', ctrlKey: true, bubbles: true }),
    );
    await vi.waitFor(() => expect(document.querySelector('[role=combobox]')).toBeTruthy());
    const input = document.querySelector<HTMLInputElement>('[role=combobox]')!;
    await vi.waitFor(() => expect(document.activeElement).toBe(input));

    input.value = 'angular';
    input.dispatchEvent(new Event('input'));
    await vi.waitFor(() =>
      expect(document.querySelectorAll('[role=option]').length).toBeLessThan(5),
    );
    expect(document.querySelector('[aria-selected=true]')!.textContent).toContain('LoopReady');
    input.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown' }));
    await vi.waitFor(() =>
      expect(document.querySelector('[aria-selected=true]')!.textContent).toContain(
        'How this site is built',
      ),
    );
    input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter' }));
    await vi.waitFor(() => expect(TestBed.inject(Router).url).toBe('/colophon'));
  });

  it('puts focus at the start of a new page', async () => {
    await open('/');
    await TestBed.inject(Router).navigateByUrl('/resume');
    expect(document.activeElement).toBe(document.querySelector('main'));
  });

  it('opens Appearance, saves the choices, closes with Escape and gives focus back', async () => {
    await open('/');
    const opener = button('Change appearance');
    opener.focus();
    opener.click();
    await vi.waitFor(() => expect(document.querySelector('[role=dialog] input')).toBeTruthy());
    [...document.querySelectorAll<HTMLInputElement>('input[name=palette]')]
      .find((i) => i.value === 'rose')!
      .click();
    button('Dark').click();
    await pause();
    document.querySelector<HTMLButtonElement>('[role=switch]')!.click();
    expect({ ...document.documentElement.dataset }).toMatchObject({
      palette: 'rose',
      theme: 'dark',
      motion: 'reduce',
    });
    expect(JSON.parse(localStorage.getItem('look')!)).toEqual({
      theme: 'dark',
      palette: 'rose',
      motion: 'reduce',
    });
    document.activeElement!.dispatchEvent(
      new KeyboardEvent('keydown', { key: 'Escape', keyCode: 27, bubbles: true }),
    );
    await vi.waitFor(() => expect(document.querySelector('[role=dialog]')).toBeNull());
    expect(document.activeElement).toBe(opener);
  });

  it('publishes an event, and holds it while the consumer is paused', async () => {
    const fixture = await open('/');
    const lane = () =>
      fixture.nativeElement.querySelectorAll('app-event-stream li .meta')[1].textContent;
    expect(lane()).toContain('2 waiting');
    button('Pause the consumer of partition 1').click();
    button('Publish a sun event').click();
    await fixture.whenStable();
    expect(lane()).toContain('3 waiting');
    expect(button('Resume the consumer of partition 1')).toBeTruthy();
  });

  it('explains a part of the diagram when it is pressed', async () => {
    const fixture = await open('/work/caravan-trips');
    button('Outbox').click();
    await fixture.whenStable();
    expect(button('Outbox').getAttribute('aria-pressed')).toBe('true');
    expect(document.querySelector('.detail')!.textContent).toContain('idempotency key');
  });

  it('filters the work page and keeps the filter in the address', async () => {
    const fixture = await open('/work?tool=AWS');
    expect(fixture.nativeElement.querySelectorAll('app-project-tile')).toHaveLength(1);
    const chip = [...document.querySelectorAll<HTMLElement>('mat-chip-option')].find(
      (c) => c.textContent!.trim() === 'Java',
    )!;
    chip.querySelector('button')!.click();
    await vi.waitFor(() => expect(TestBed.inject(Router).url).toBe('/work?tool=Java'));
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelectorAll('app-project-tile')).toHaveLength(2);
  });
});
