import { Component, computed, input } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { RouterLink } from '@angular/router';
import { PROJECTS } from '../../../content/projects';
import { Project } from '../../../content/types';
import { Diagram } from '../../shared/diagram';
import { DraftNote } from '../../shared/draft-note';
import { Icon } from '../../shared/icon';
import { ProjectArt } from '../../shared/project-art';
import { SplitDemo } from './split-demo';

@Component({
  selector: 'app-case-study',
  imports: [Diagram, DraftNote, Icon, MatButton, ProjectArt, RouterLink, SplitDemo],
  templateUrl: './case-study.html',
  styleUrl: './case-study.scss',
})
export default class CaseStudy {
  /** Filled in by the route resolver. */
  readonly project = input.required<Project>();

  protected readonly sections = computed(() => {
    const p = this.project();
    return [
      { id: 'problem', label: 'The problem' },
      { id: 'architecture', label: 'How it fits together' },
      { id: 'decisions', label: 'Decisions' },
      ...(p.hard ? [{ id: 'hard-part', label: 'The hard part' }] : []),
      { id: 'today', label: 'Where it stands' },
      ...(p.next.length ? [{ id: 'next', label: 'What comes next' }] : []),
    ];
  });

  protected readonly following = computed(
    () => PROJECTS[(PROJECTS.indexOf(this.project()) + 1) % PROJECTS.length],
  );
}
