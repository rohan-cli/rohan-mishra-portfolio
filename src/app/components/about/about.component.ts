import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { ABOUT_CARDS } from '../../constants';
import { RevealDirective } from '../../directives/reveal.directive';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule, RevealDirective],
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss',
})
export class AboutComponent {
  cards = ABOUT_CARDS;
}
