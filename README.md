# Portfolio Upgrade — Apple Glass Design

## What's included

| File | Description |
|------|-------------|
| `src/styles.scss` | **Replace** your existing styles.scss — full glass design system |
| `src/app/app.component.*` | Root shell — add ScrollService init + mouse parallax |
| `src/app/services/scroll.service.ts` | Active section tracker (IntersectionObserver) |
| `src/app/directives/reveal.directive.ts` | `appReveal` scroll-reveal directive |
| `src/app/components/navbar/` | Glassmorphic sticky navbar with active link highlight |
| `src/app/components/hero/` | Particle canvas + code card + animated headline |
| `src/app/components/about/` | Two-column layout with glass feature cards |
| `src/app/components/skills/` | Animated skill bars + tech icon grid |
| `src/app/components/projects/` | Project cards with featured highlight |
| `src/app/components/contact/` | Contact form (EmailJS) + footer |

---

## Setup steps

### 1. Replace / add files
Copy the files from this bundle into the matching paths in your project.

### 2. No new packages needed
Everything uses your existing deps:
- `@angular/forms` (ReactiveFormsModule — already in your package.json)
- `@emailjs/browser` (already installed)
- `@fortawesome/fontawesome-free` (already installed)

### 3. Update EmailJS credentials
In `contact.component.ts`, replace:
```ts
const EMAILJS_SERVICE  = 'YOUR_SERVICE_ID';
const EMAILJS_TEMPLATE = 'YOUR_TEMPLATE_ID';
const EMAILJS_PUBLIC   = 'YOUR_PUBLIC_KEY';
```

### 4. Personalise content
- **Hero stats**: edit `stats` array in `hero.component.ts`
- **About cards**: edit `cards` array in `about.component.ts`
- **Skills**: edit `skills` and `techs` arrays in `skills.component.ts`
- **Projects**: edit `projects` array in `projects.component.ts`
- **Contact email**: update `href` in `contact.component.html`

### 5. Run
```bash
ng serve
```

---

## Design features

### Apple Glassmorphism
- `backdrop-filter: blur()` on all cards and navbar
- Semi-transparent layered backgrounds with subtle border highlights
- Gradient border glow on featured elements
- Mouse-parallax orb that follows cursor

### Scroll-snap sections
Each section is `scroll-snap-align: start` — the page locks to full-screen sections on scroll.

### Scroll reveal (`appReveal` directive)
Add to any element:
```html
<div appReveal>Fades up on scroll</div>
<div appReveal revealDirection="left" [revealDelay]="0.2">Slides from left</div>
```
Directions: `up` (default) · `left` · `right` · `scale`

### Active navbar tracking
`ScrollService` uses IntersectionObserver to detect which section is in view and highlights the matching nav link.

### Particle canvas (Hero)
Pure Canvas2D — no external lib. Floating dots with connecting lines, driven by requestAnimationFrame.

---

## Customising the colour palette

All colours live in CSS variables at the top of `styles.scss`:

```scss
--accent-blue:   #2979ff;
--accent-cyan:   #00e5ff;
--accent-purple: #7c4dff;
--accent-pink:   #e040fb;
--accent-teal:   #1de9b6;
```

Change these to match your personal brand.
