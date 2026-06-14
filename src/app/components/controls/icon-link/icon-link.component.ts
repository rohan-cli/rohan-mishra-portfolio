import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-icon-link',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './icon-link.component.html',
  styleUrl: './icon-link.component.scss',
})
export class IconLinkComponent {
  @Input() href: string = '#';
  @Input() icon: string = 'fas fa-link';
  @Input() label: string = 'Link';
  @Input() variant: 'glass' | 'secondary' = 'glass';
  @Input() newTab: boolean = true;

  get resolvedTarget(): string {
    return this.newTab ? '_blank' : '_self';
  }

  get resolvedRel(): string {
    return this.newTab ? 'noopener noreferrer' : '';
  }

  get iconLinkClass(): string {
    return `icon-link icon-link-${this.variant}`;
  }
}
