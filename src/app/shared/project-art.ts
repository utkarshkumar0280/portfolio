import { Component, input } from '@angular/core';
import { Project } from '../../content/types';
import { shapePath } from './shapes';

/** Hand-drawn SVG scenes, one per project, coloured from the theme. */
@Component({
  selector: 'app-project-art',
  host: { 'aria-hidden': 'true', '[class]': 'project().tone' },
  template: `
    @switch (project().slug) {
      @case ('caravan-trips') {
        <svg viewBox="0 0 640 440" preserveAspectRatio="xMinYMax slice">
          <path class="field" [attr.d]="sun" />
          <path
            class="far"
            d="M10 440 L92 176 Q104 164 116 176 L176 236 L262 128 Q276 112 290 128 L388 246 L452 188 Q464 178 476 188 L640 330 V440 H0Z"
          />
          <path
            class="snow"
            d="M224 176 L262 128 Q276 112 290 128 L330 176 L304 168 L284 188 L262 166 L244 186Z"
          />
          <path class="mid" d="M0 440 Q70 262 196 306 T410 290 T640 306 V440 H0Z" />
          <path class="near" d="M0 440 Q120 352 330 372 T640 362 V440 H0Z" />
          <g transform="translate(236 268)">
            <path class="ink" d="M172 92 h44 a7 7 0 0 1 0 13 h-44z" />
            <path
              class="paper"
              d="M14 0 H140 Q176 0 180 38 L184 84 Q184 104 164 104 H14 Q0 104 0 90 V14 Q0 0 14 0Z"
            />
            <path class="pop" d="M0 62 H182 L184 84 Q184 104 164 104 H14 Q0 104 0 90Z" />
            <rect class="glass" x="18" y="18" width="46" height="32" rx="8" />
            <path class="glass" d="M124 18 h16 q16 0 18 18 l1 14 h-35z" />
            <rect class="ink" x="78" y="20" width="32" height="78" rx="7" />
            <rect class="paper" x="85" y="27" width="18" height="22" rx="4" />
            <circle class="ink" cx="48" cy="106" r="19" />
            <circle class="paper" cx="48" cy="106" r="8" />
            <rect class="field" x="34" y="-15" width="86" height="15" rx="7" />
          </g>
        </svg>
      }
      @case ('loopready') {
        <svg viewBox="0 0 640 440" preserveAspectRatio="xMidYMid slice">
          <path class="ring" d="M441 142 A144 144 0 1 0 464 226" />
          <path class="ink" d="M388 92 L494 112 L424 190Z" />
          <g transform="translate(320 220) scale(.84) translate(-321 -226)">
            <rect class="paper" x="196" y="122" width="250" height="196" rx="26" />
            <path class="paper" d="M236 300 v62 l66 -52z" />
            <rect class="ink" x="226" y="156" width="150" height="18" rx="9" />
            <rect class="track" x="226" y="198" width="190" height="24" rx="12" />
            <rect class="deep" x="226" y="198" width="152" height="24" rx="12" />
            <rect class="track" x="226" y="234" width="190" height="24" rx="12" />
            <rect class="deep" x="226" y="234" width="104" height="24" rx="12" />
            <rect class="track" x="226" y="270" width="190" height="24" rx="12" />
            <rect class="field" x="226" y="270" width="172" height="24" rx="12" />
          </g>
        </svg>
      }
      @case ('confluai') {
        <svg viewBox="0 0 640 440" preserveAspectRatio="xMidYMid slice">
          <g transform="translate(38 28) scale(.88)">
            <rect
              class="deep"
              x="150"
              y="50"
              width="250"
              height="320"
              rx="22"
              transform="rotate(-9 275 210)"
            />
            <rect
              class="pop"
              x="176"
              y="52"
              width="250"
              height="320"
              rx="22"
              transform="rotate(-3 300 212)"
            />
            <rect
              class="paper"
              x="206"
              y="60"
              width="250"
              height="320"
              rx="22"
              transform="rotate(4 330 220)"
            />
            <g transform="rotate(4 330 220)">
              <rect class="ink2" x="236" y="94" width="130" height="18" rx="9" />
              <rect class="line" x="236" y="136" width="190" height="12" rx="6" />
              <rect class="field" x="230" y="162" width="178" height="26" rx="8" />
              <rect class="line" x="236" y="202" width="190" height="12" rx="6" />
              <rect class="line" x="236" y="228" width="150" height="12" rx="6" />
              <rect class="line" x="236" y="254" width="176" height="12" rx="6" />
            </g>
            <path class="wire" d="M412 184 C480 190 470 262 500 288" />
            <path class="field" [attr.d]="mark" />
            <path class="tick" d="M484 316 l18 18 l34 -38" />
          </g>
        </svg>
      }
    }
  `,
  styles: `
    :host {
      display: block;
      overflow: hidden;
    }
    svg {
      display: block;
      width: 100%;
      height: 100%;
    }
    .field {
      fill: var(--field);
    }
    .deep {
      fill: var(--deep);
    }
    .pop {
      fill: var(--pop);
    }
    .paper {
      fill: #fff;
    }
    .ink,
    .ink2 {
      fill: var(--on-field);
    }
    .far {
      fill: color-mix(in srgb, var(--deep) 72%, #fff);
    }
    .snow {
      fill: #fff;
    }
    .mid {
      fill: color-mix(in srgb, var(--deep) 78%, #000);
    }
    .near {
      fill: color-mix(in srgb, var(--deep) 52%, #000);
    }
    .glass {
      fill: color-mix(in srgb, var(--deep) 30%, #fff);
    }
    .track {
      fill: color-mix(in srgb, var(--on-field) 14%, #fff);
    }
    .line {
      fill: color-mix(in srgb, var(--on-field) 24%, #fff);
    }
    .ring {
      fill: none;
      stroke: var(--on-field);
      stroke-width: 36;
    }
    .wire {
      fill: none;
      stroke: #fff;
      stroke-width: 5;
      stroke-dasharray: 2 12;
      stroke-linecap: round;
    }
    .tick {
      fill: none;
      stroke: var(--on-field);
      stroke-width: 12;
      stroke-linecap: round;
      stroke-linejoin: round;
    }
  `,
})
export class ProjectArt {
  readonly project = input.required<Project>();
  protected readonly sun = shapePath('flower', 498, 112, 72);
  protected readonly mark = shapePath('sun', 510, 316, 62);
}
