import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-textarea',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './textarea.component.html',
  styleUrl: './textarea.component.scss',
})
export class TextareaComponent {
  @Input() label: string = '';
  @Input() placeholder: string = '';
  @Input() rows: number = 5;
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
