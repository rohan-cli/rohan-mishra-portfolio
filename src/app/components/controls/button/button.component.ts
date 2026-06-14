import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-button',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './button.component.html',
  styleUrl: './button.component.scss',
})
export class ButtonComponent {
  @Input() label: string = 'Button';
  @Input() type: 'button' | 'submit' = 'button';
  @Input() variant: 'primary' | 'secondary' | 'glass' = 'primary';
  @Input() disabled: boolean = false;
  @Input() loading: boolean = false;
  @Input() icon: string = ''; // Font Awesome class (e.g., 'fas fa-arrow-right')
  @Input() loadingIcon: string = 'fas fa-circle-notch'; // Default spinner icon
  @Input() loadingText: string = 'Loading…';

  @Output() clicked = new EventEmitter<void>();

  onClick(): void {
    if (!this.disabled && !this.loading) {
      this.clicked.emit();
    }
  }

  get isDisabled(): boolean {
    return this.disabled || this.loading;
  }

  get buttonClass(): string {
    return `btn-${this.variant}`;
  }
}
