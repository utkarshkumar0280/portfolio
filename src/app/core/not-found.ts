import { Component } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-not-found',
  imports: [MatButton, RouterLink],
  template: `
    <section class="wrap band">
      <h1>There is no page here</h1>
      <p class="lede">The link may be old, or a letter may be missing from the address.</p>
      <p class="actions">
        <a matButton="filled" routerLink="/">Go to the home page</a>
        <a matButton="outlined" routerLink="/work">See the work</a>
      </p>
    </section>
  `,
  styles: `
    section {
      display: grid;
      gap: 1.25rem;
      min-height: 50vh;
      align-content: center;
    }
    .actions {
      display: flex;
      flex-wrap: wrap;
      gap: 0.75rem;
    }
  `,
})
export default class NotFound {}
