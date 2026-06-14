import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-link-button',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './link-button.component.html',
  styleUrl: './link-button.component.scss',
})
export class LinkButtonComponent {
  @Input() href: string = '#';
  @Input() label: string = 'Link';
  @Input() variant: 'primary' | 'secondary' | 'glass' = 'primary';
  @Input() icon: string = '';
  @Input() target: string = '_self';
  @Input() rel: string = '';
  @Input() newTab: boolean = false;

  get resolvedTarget(): string {
    return this.newTab ? '_blank' : this.target;
  }

  get resolvedRel(): string {
    return this.newTab ? 'noopener noreferrer' : this.rel;
  }

  get linkClass(): string {
    return `btn-${this.variant}`;
  }
}
