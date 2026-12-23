import { inject } from '@angular/core';
import {
  ActivatedRouteSnapshot,
  RedirectCommand,
  ResolveFn,
  Router,
  Routes,
} from '@angular/router';
import { projectBySlug } from '../content/projects';
import { SITE } from '../content/site';
import { Project } from '../content/types';

const orNotFound = <T>(value: T | undefined) =>
  value ?? new RedirectCommand(inject(Router).parseUrl('/404'), { skipLocationChange: true });

const project: ResolveFn<Project> = (route) => orNotFound(projectBySlug(route.params['slug']));

const projectTitle: ResolveFn<string> = (route: ActivatedRouteSnapshot) =>
  projectBySlug(route.params['slug'])?.name ?? 'Page not found';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./features/home/home'),
    data: { description: `${SITE.role}. ${SITE.pitch}` },
  },
  {
    path: 'work',
    title: 'Work',
    loadComponent: () => import('./features/work/work-list'),
    data: { description: 'Projects by Utkarsh Kumar, with the decisions behind each one.' },
  },
  {
    path: 'work/:slug',
    title: projectTitle,
    resolve: { project },
    loadComponent: () => import('./features/work/case-study'),
  },
  {
    path: 'resume',
    title: 'Resume',
    loadComponent: () => import('./features/resume/resume'),
    data: {
      description:
        'Experience, skills and education of Utkarsh Kumar, software engineer in Bangalore.',
    },
  },
  {
    path: 'colophon',
    title: 'How this site is built',
    loadComponent: () => import('./features/colophon/colophon'),
    data: { description: 'The Angular and Material 3 choices behind this site.' },
  },
  {
    path: '404',
    title: 'Page not found',
    loadComponent: () => import('./core/not-found'),
  },
  {
    path: '**',
    title: 'Page not found',
    loadComponent: () => import('./core/not-found'),
  },
];
