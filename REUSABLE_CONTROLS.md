# Reusable Form Controls Documentation

## Overview

Created a collection of reusable form control components to standardize input handling and reduce code duplication across the application.

## Components Created

### 1. **InputTextComponent** (`input-text.component.ts`)

**Location:** `src/app/components/controls/input-text/`

A reusable text input control with built-in validation and error handling.

**Inputs:**

- `label: string` - Input field label
- `placeholder: string` - Placeholder text
- `type: string` - Input type (e.g., 'text', 'email', 'password') - default: 'text'
- `control: FormControl` - FormControl instance from reactive form
- `errorMessages: { [key: string]: string }` - Error message map (e.g., `{ required: 'Name is required' }`)
- `submitted: boolean` - Whether form has been submitted

**Usage Example:**

```html
<app-input-text label="Name" type="text" placeholder="Your name" [control]="f['name']" [errorMessages]="{ required: 'Name is required' }" [submitted]="submitted"> </app-input-text>
```

---

### 2. **TextareaComponent** (`textarea.component.ts`)

**Location:** `src/app/components/controls/textarea/`

A reusable textarea control with validation and error handling.

**Inputs:**

- `label: string` - Textarea label
- `placeholder: string` - Placeholder text
- `rows: number` - Number of rows - default: 5
- `control: FormControl` - FormControl instance from reactive form
- `errorMessages: { [key: string]: string }` - Error message map
- `submitted: boolean` - Whether form has been submitted

**Usage Example:**

```html
<app-textarea label="Message" placeholder="Tell me about your project…" [control]="f['message']" [errorMessages]="{ required: 'Message is required' }" [submitted]="submitted" [rows]="5"> </app-textarea>
```

---

### 3. **ButtonComponent** (`button.component.ts`)

**Location:** `src/app/components/controls/button/`

A reusable button component with loading state, icon support, and variants.

**Inputs:**

- `label: string` - Button text - default: 'Button'
- `type: 'button' | 'submit'` - Button type - default: 'button'
- `variant: 'primary' | 'secondary' | 'glass'` - Button style variant - default: 'primary'
- `disabled: boolean` - Disabled state - default: false
- `loading: boolean` - Loading state (shows spinner) - default: false
- `icon: string` - Font Awesome icon class (e.g., 'fas fa-arrow-right')
- `loadingIcon: string` - Icon shown during loading - default: 'fas fa-circle-notch'
- `loadingText: string` - Text shown during loading - default: 'Loading…'

**Output:**

- `clicked: EventEmitter<void>` - Emits when button is clicked

**Usage Examples:**

Primary button with icon:

```html
<app-button type="submit" variant="primary" label="Send message" icon="fas fa-paper-plane" [disabled]="false"> </app-button>
```

Loading state:

```html
<app-button type="submit" variant="primary" label="Send message" loadingText="Sending…" [loading]="sending" [disabled]="sending" icon="fas fa-paper-plane" loadingIcon="fas fa-circle-notch"> </app-button>
```

Glass variant:

```html
<app-button variant="glass" label="Cancel" (clicked)="onCancel()"> </app-button>
```

---

## Integration with ContactComponent

The `ContactComponent` has been refactored to use these reusable controls:

```typescript
// Component imports
import { InputTextComponent } from '../controls/input-text/input-text.component';
import { TextareaComponent } from '../controls/textarea/textarea.component';
import { ButtonComponent } from '../controls/button/button.component';

// In component imports array
imports: [
  CommonModule,
  ReactiveFormsModule,
  RevealDirective,
  InputTextComponent,
  TextareaComponent,
  ButtonComponent,
],
```

**Form Setup:**

```typescript
constructor(private fb: FormBuilder) {
  this.contactForm = this.fb.group({
    name: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    subject: [''],
    message: ['', Validators.required],
  });
}
```

**Template Usage:**

```html
<form [formGroup]="contactForm" (ngSubmit)="onSubmit()" novalidate>
  <div class="form-row">
    <app-input-text label="Name" [placeholder]="placeholders.name" [control]="f['name']" [errorMessages]="{ required: errors.nameRequired }" [submitted]="submitted"> </app-input-text>

    <app-input-text label="Email" type="email" [placeholder]="placeholders.email" [control]="f['email']" [errorMessages]="{ required: errors.emailRequired, email: errors.emailInvalid }" [submitted]="submitted"> </app-input-text>
  </div>

  <app-textarea label="Message" [placeholder]="placeholders.message" [control]="f['message']" [errorMessages]="{ required: errors.messageRequired }" [submitted]="submitted" [rows]="5"> </app-textarea>

  <app-button type="submit" variant="primary" label="Send message" loadingText="Sending…" [disabled]="sending" [loading]="sending" icon="fas fa-paper-plane" loadingIcon="fas fa-circle-notch"> </app-button>
</form>
```

---

## Styling

All controls include professional styling with:

- **Focus states** with glow effects
- **Error states** with red highlighting
- **Smooth transitions** for interactive feedback
- **Glassmorphism support** for modern UI
- **Responsive design** that works on all screen sizes
- **Accessibility** with proper labels and ARIA support

### Button Variants

1. **Primary** - Gradient blue button with shadow
2. **Secondary** - Outlined button with border
3. **Glass** - Glassmorphism effect with backdrop blur

---

## Benefits

✅ **Code Reusability** - Eliminates duplicate form control markup  
✅ **Consistency** - Uniform styling and behavior across all inputs  
✅ **Maintainability** - Single source of truth for control logic  
✅ **Type Safety** - Full TypeScript support with proper typing  
✅ **Accessibility** - Built-in labels, error messaging, and ARIA  
✅ **Easy Integration** - Simple prop-based API  
✅ **Scalability** - Ready to use in any component

---

## Future Enhancements

Potential components to add:

- `SelectComponent` - Dropdown select control
- `CheckboxComponent` - Checkbox with label
- `RadioComponent` - Radio button group
- `FileUploadComponent` - File input with preview
- `DatePickerComponent` - Date selection control
- `ToggleSwitchComponent` - Toggle switch control
- `SearchComponent` - Search input with debouncing
- `FormErrorAlertComponent` - Global error display

---

## File Structure

```
src/app/components/
├── controls/
│   ├── input-text/
│   │   ├── input-text.component.ts
│   │   ├── input-text.component.html
│   │   └── input-text.component.scss
│   ├── textarea/
│   │   ├── textarea.component.ts
│   │   ├── textarea.component.html
│   │   └── textarea.component.scss
│   └── button/
│       ├── button.component.ts
│       ├── button.component.html
│       └── button.component.scss
└── contact/
    ├── contact.component.ts
    ├── contact.component.html
    └── contact.component.scss
```
