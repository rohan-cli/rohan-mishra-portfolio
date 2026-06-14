import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { PROJECTS } from '../../constants';
import { RevealDirective } from '../../directives/reveal.directive';
import { BadgeComponent } from '../controls/badge/badge.component';
import { IconLinkComponent } from '../controls/icon-link/icon-link.component';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule, RevealDirective, IconLinkComponent, BadgeComponent],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.scss',
})
export class ProjectsComponent {
  projects = PROJECTS;
}
