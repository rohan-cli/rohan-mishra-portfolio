import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-input-text',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './input-text.component.html',
  styleUrl: './input-text.component.scss',
})
export class InputTextComponent {
  @Input() label: string = '';
  @Input() placeholder: string = '';
  @Input() type: string = 'text';
  @Input() control!: FormControl;
  @Input() errorMessages: { [key: string]: string } = {};
  @Input() submitted: boolean = false;

  get hasError(): boolean {
    return this.submitted && this.control?.invalid;
  }

  get errorMessage(): string {
    if (!this.control?.errors || !this.submitted) return '';
    for (const [errorKey, errorMsg] of Object.entries(this.errorMessages)) {
      if (this.control.errors[errorKey]) {
        return errorMsg;
      }
    }
    return '';
  }
}
