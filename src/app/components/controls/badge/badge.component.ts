import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-badge',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './badge.component.html',
  styleUrl: './badge.component.scss',
})
export class BadgeComponent {
  @Input() text: string = '';
  @Input() icon: string = '';
  @Input() type: 'primary' | 'success' | 'info' | 'featured' = 'primary';
  @Input() showDot: boolean = true;

  get badgeClass(): string {
    return `badge badge-${this.type}`;
  }
}
