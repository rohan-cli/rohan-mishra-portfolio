import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import emailjs from '@emailjs/browser';
import {
  CONTACT_EMAIL,
  CONTACT_GITHUB,
  CONTACT_LINKEDIN,
  CONTACT_TWITTER,
  EMAILJS_CONFIG,
  FORM_ERRORS,
  FORM_MESSAGES,
  FORM_PLACEHOLDERS,
} from '../../constants';
import { RevealDirective } from '../../directives/reveal.directive';
import { ButtonComponent } from '../controls/button/button.component';
import { IconLinkComponent } from '../controls/icon-link/icon-link.component';
import { InputTextComponent } from '../controls/input-text/input-text.component';
import { TextareaComponent } from '../controls/textarea/textarea.component';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RevealDirective,
    InputTextComponent,
    TextareaComponent,
    ButtonComponent,
    IconLinkComponent,
  ],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss',
})
export class ContactComponent {
  contactForm: FormGroup;
  submitted = false;
  sending = false;
  year = new Date().getFullYear();

  // Expose constants to template
  placeholders = FORM_PLACEHOLDERS;
  errors = FORM_ERRORS;
  contactEmail = CONTACT_EMAIL;
  contactGithub = CONTACT_GITHUB;
  contactLinkedin = CONTACT_LINKEDIN;
  contactTwitter = CONTACT_TWITTER;

  constructor(private fb: FormBuilder) {
    this.contactForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      subject: [''],
      message: ['', Validators.required],
    });
  }

  get f() {
    return this.contactForm.controls as {
      name: FormControl;
      email: FormControl;
      subject: FormControl;
      message: FormControl;
    };
  }

  async onSubmit(): Promise<void> {
    this.submitted = true;
    if (this.contactForm.invalid) return;

    this.sending = true;
    try {
      await emailjs.send(
        EMAILJS_CONFIG.SERVICE_ID,
        EMAILJS_CONFIG.TEMPLATE_ID,
        {
          from_name: this.f['name'].value as string,
          from_email: this.f['email'].value as string,
          subject: this.f['subject'].value as string,
          message: this.f['message'].value as string,
        },
        EMAILJS_CONFIG.PUBLIC_KEY
      );
      this.contactForm.reset();
      this.submitted = false;
      alert(FORM_MESSAGES.success);
    } catch (err) {
      console.error('EmailJS error:', err);
      alert(FORM_MESSAGES.error);
    } finally {
      this.sending = false;
    }
  }
}
