import { A11yModule } from '@angular/cdk/a11y';
import { Overlay } from '@angular/cdk/overlay';
import { ComponentPortal } from '@angular/cdk/portal';
import { Component, Injector, inject } from '@angular/core';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { MatSlideToggle } from '@angular/material/slide-toggle';
import { Appearance, PALETTES } from './appearance';

@Component({
  selector: 'app-appearance-panel',
  imports: [A11yModule, MatButtonToggleModule, MatSlideToggle],
  template: `
    <div class="panel" role="dialog" aria-label="Appearance" cdkTrapFocus cdkTrapFocusAutoCapture>
      <fieldset>
        <legend>Colour</legend>
        <div class="swatches">
          @for (palette of palettes; track palette.id) {
            <label>
              <input
                type="radio"
                name="palette"
                [value]="palette.id"
                [checked]="look.palette() === palette.id"
                (change)="look.setPalette(palette.id)"
              />
              <span class="swatch" [style.background]="palette.swatch"></span>
              {{ palette.label }}
            </label>
          }
        </div>
      </fieldset>
      <mat-button-toggle-group
        aria-label="Theme"
        [value]="look.theme()"
        (change)="look.setTheme($event.value)"
        hideSingleSelectionIndicator
      >
        <mat-button-toggle value="system">System</mat-button-toggle>
        <mat-button-toggle value="light">Light</mat-button-toggle>
        <mat-button-toggle value="dark">Dark</mat-button-toggle>
      </mat-button-toggle-group>
      <mat-slide-toggle [checked]="look.motionOff()" (change)="look.setMotionOff($event.checked)"
        >Reduce motion</mat-slide-toggle
      >
    </div>
  `,
  styles: `
    .panel {
      display: grid;
      gap: 1.25rem;
      width: min(21rem, calc(100vw - 1.5rem));
      padding: 1.25rem;
      border-radius: 28px;
      background: var(--mat-sys-surface-container-high);
      color: var(--mat-sys-on-surface);
      box-shadow: var(--mat-sys-level3);
    }
    fieldset {
      margin: 0;
      padding: 0;
      border: 0;
      min-width: 0;
    }
    legend {
      padding: 0;
      margin-bottom: 0.6rem;
      font-weight: 600;
    }
    .swatches {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
    }
    label {
      position: relative;
      display: grid;
      justify-items: center;
      gap: 0.35rem;
      font-size: 0.875rem;
      cursor: pointer;
    }
    input {
      position: absolute;
      opacity: 0;
      inset: 0;
      width: 100%;
      height: 100%;
      margin: 0;
      cursor: pointer;
    }
    .swatch {
      width: 3rem;
      height: 3rem;
      border-radius: 50%;
      transition: border-radius 0.25s;
    }
    input:checked + .swatch {
      border-radius: 14px;
      outline: 3px solid var(--mat-sys-on-surface);
      outline-offset: 3px;
    }
    input:focus-visible + .swatch {
      outline: 3px dashed var(--mat-sys-primary);
      outline-offset: 3px;
    }
    mat-button-toggle-group {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
    }
  `,
})
export class AppearancePanel {
  protected readonly look = inject(Appearance);
  protected readonly palettes = PALETTES;
}

/** Opens the panel under the button. Escape or a click outside closes it. */
export function openAppearancePanel(injector: Injector, origin: HTMLElement, closed: () => void) {
  const overlay = injector.get(Overlay);
  const ref = overlay.create({
    hasBackdrop: true,
    backdropClass: 'cdk-overlay-transparent-backdrop',
    positionStrategy: overlay
      .position()
      .flexibleConnectedTo(origin)
      .withPositions([
        { originX: 'end', originY: 'bottom', overlayX: 'end', overlayY: 'top', offsetY: 8 },
      ])
      .withPush(true)
      .withViewportMargin(12),
  });
  ref.attach(new ComponentPortal(AppearancePanel));
  ref.backdropClick().subscribe(() => ref.dispose());
  ref.keydownEvents().subscribe((event) => {
    if (event.key === 'Escape') ref.dispose();
  });
  ref.detachments().subscribe(closed);
}
