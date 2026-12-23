import { DOCUMENT, Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { ActivatedRouteSnapshot, RouterStateSnapshot, TitleStrategy } from '@angular/router';
import { SITE, SITE_URL } from '../../content/site';
import { Project } from '../../content/types';

/** Sets the title, description and link-preview tags for each page. */
@Injectable({ providedIn: 'root' })
export class PageMeta extends TitleStrategy {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly document = inject(DOCUMENT);

  override updateTitle(state: RouterStateSnapshot) {
    const page = this.buildTitle(state);
    const title = page ? `${page} | ${SITE.name}` : `${SITE.name}, software engineer`;
    this.title.setTitle(title);

    let route: ActivatedRouteSnapshot = state.root;
    while (route.firstChild) route = route.firstChild;
    const project = route.data['project'] as Project | undefined;
    const description: string = project?.tagline ?? route.data['description'] ?? SITE.pitch;

    this.meta.updateTag({ name: 'description', content: description });
    this.meta.updateTag({ property: 'og:title', content: title });
    this.meta.updateTag({ property: 'og:description', content: description });
    this.meta.updateTag({ property: 'og:type', content: 'website' });
    if (!SITE_URL) return;
    if (['404', '**'].includes(route.routeConfig?.path ?? '')) this.clearCanonical();
    else this.setCanonical(SITE_URL + state.url.split(/[?#]/)[0]);
  }

  /** A wrong address has no page of its own to point to. */
  private clearCanonical() {
    this.meta.removeTag('property="og:url"');
    this.document.head.querySelector('link[rel=canonical]')?.remove();
  }

  private setCanonical(href: string) {
    this.meta.updateTag({ property: 'og:url', content: href });
    let link = this.document.head.querySelector<HTMLLinkElement>('link[rel=canonical]');
    if (!link) {
      link = this.document.createElement('link');
      link.rel = 'canonical';
      this.document.head.appendChild(link);
    }
    link.href = href;
  }
}
