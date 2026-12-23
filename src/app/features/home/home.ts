import { Component } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { RouterLink } from '@angular/router';
import { PROJECTS } from '../../../content/projects';
import { JOBS, PRINCIPLES, SITE, STACK } from '../../../content/site';
import { Experience } from '../../shared/experience';
import { ProjectTile } from '../../shared/project-tile';
import { EventStream } from './event-stream';

@Component({
  selector: 'app-home',
  imports: [EventStream, Experience, MatButton, ProjectTile, RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export default class Home {
  protected readonly site = SITE;
  protected readonly stack = STACK;
  protected readonly now = JOBS[0];
  protected readonly before = JOBS[1];
  protected readonly projects = PROJECTS;
  protected readonly principles = PRINCIPLES;
}
