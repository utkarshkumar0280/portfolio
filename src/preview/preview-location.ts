import { HashLocationStrategy } from '@angular/common';
import { Injectable } from '@angular/core';

/**
 * Only for the single-file preview, whose host passes on nothing but a plain
 * #name. "/work/caravan-trips#next" becomes "#work--caravan-trips---next".
 */
export const toHash = (url: string) =>
  url
    .replace(/^\//, '')
    .replace(/#/, '---')
    .replace(/\?tool=/, '-t-')
    .replace(/\//g, '--');

export const fromHash = (hash: string) => {
  const url = hash
    .replace(/^#/, '')
    .replace(/---/, '#')
    .replace(/-t-/, '?tool=')
    .replace(/--/g, '/');
  return `/${url}`;
};

@Injectable()
export class PreviewLocation extends HashLocationStrategy {
  override path() {
    return fromHash(window.location.hash);
  }
  override prepareExternalUrl(internal: string) {
    return `#${toHash(internal)}`;
  }
  override pushState(state: unknown, title: string, path: string, query: string) {
    this.write('pushState', state, path + query);
  }
  override replaceState(state: unknown, title: string, path: string, query: string) {
    this.write('replaceState', state, path + query);
  }
  private write(method: 'pushState' | 'replaceState', state: unknown, url: string) {
    try {
      window.history[method](state, '', this.prepareExternalUrl(url));
    } catch {
      // Some frames refuse history changes. The page still opens; only Back is lost.
    }
  }
}
