import { Component } from '@angular/core';
import { SHOW_DRAFT_NOTES } from '../../content/site';

/** Marks missing content while the site is a draft. One switch hides them all. */
@Component({
  selector: 'app-draft-note',
  template: `
    @if (show) {
      <div class="note"><strong>Draft note.</strong>&ngsp;<ng-content /></div>
    }
  `,
  styles: `
    :host {
      display: block;
    }
    .note {
      padding: 0.8rem 1.1rem;
      border: 2px dashed var(--mat-sys-outline);
      border-radius: 16px;
      font-size: 0.9375rem;
      line-height: 1.5;
      max-width: 68ch;
    }
  `,
})
export class DraftNote {
  protected readonly show = SHOW_DRAFT_NOTES;
}
