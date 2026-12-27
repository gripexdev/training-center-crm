# Design Rules & UI Library Guidelines

## Design Vision

The training center application follows a clean, professional, modern design with:

- **Color Palette**: Earthy, professional tones - muted backgrounds (#FAFAF8), dark text (#111111), accent green (#A4E45B) for positive actions
- **Typography**: Inter font family for readability
- **Spacing**: Generous whitespace, rounded corners (8px-24px)
- **UI Style**: Minimalist, data-focused interface appropriate for a training CRM
- **Dark Mode**: Supported via CSS variables (toggle available in settings)

---

## 1. Tailwind CSS (✅ Active)

- CSS variables for theming (`src/index.css` `@theme` block)
- Custom colors: background `#FAFAF8`, foreground `#111111`, accent `#A4E45B`, border `#EAEAEA`
- Custom border radius: 8px-24px (sm, md, lg, xl, 2xl)
- Custom shadow scales: sm, md, lg
- **Rule**: Use CSS variable color classes (`bg-background`, `text-foreground`) when possible; use hex values for static brand colors

## 2. shadcn/ui (Planned - Not Installed)

- Built on Tailwind + Radix UI primitives for accessibility
- **Rule**: Components must match the existing design system (colors, radius, shadows)
- Focus on data-heavy components: Table, Dialog/Modal, Select, Checkbox, Badge, Popover, Toast
- Configuration via `components.json`; components placed in `src/components/ui/`
- **Important**: shadcn uses CSS variables (`--primary`, `--border`, etc.). Keep these aligned with current `#FAFAF8`, `#111111`, `#A4E45B` palette to preserve the design vision

## 3. Lucide React (✅ Active)

- Already installed (`lucide-react ^0.445.0`)
- **Rule**: Use a consistent icon set; prefer Lucide for all icons
- Match icon size conventions: `w-4 h-4` for buttons, `w-5 h-5` for nav, `w-18 h-18` for stat cards
- Use `stroke-width` variants consistently (default 2)

## 4. Motion (Framer Motion) (Planned - Not Installed)

- Package: `framer-motion` (or `motion` package)
- **Rule**: Subtle, professional animations only - no flashy/flash effects
- Recommended: page transitions, card hover, list enter/exit, skeleton loading fades
- Respect `prefers-reduced-motion` for accessibility
- **Rule**: Keep animation durations short (150-300ms) for UI interactions; longer (400-600ms) for page transitions

## 5. Aceternity UI (Planned - Not Installed)

- Component library with advanced animations/visual effects (based on Tailwind + Framer Motion)
- **Rule**: Use sparingly for key visual moments only (hero sections, hover effects, loading states)
- **Caution**: Aceternity components sometimes bring their own styling that may conflict with the brand palette. Customize colors to match `#FAFAF8` / `#111111` / `#A4E45B`
- Verify accessibility before adopting any Aceternity component

---

## Component Style Rules (Mandatory)

```tsx
// ✅ CORRECT: Card Container
<div className="bg-white rounded-2xl p-6 border border-[#EAEAEA] shadow-sm">

// ✅ CORRECT: Page Title
<h1 className="text-2xl font-bold tracking-tight text-[#111111]">Title</h1>
<p className="text-sm text-[#858585]">Subtitle</p>

// ✅ CORRECT: Status Badge
<span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700">
  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
  Active
</span>

// ✅ CORRECT: Primary Button
<button className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#111111] text-white text-xs font-semibold hover:bg-black transition-all shadow-sm">

// ✅ CORRECT: Icon Button
<button className="p-1.5 text-[#858585] hover:text-[#111111] hover:bg-[#FAFAF8] rounded-lg transition-all">
```

## Color Reference

| Purpose | Value | Tailwind Class |
|---------|-------|----------------|
| Background | #FAFAF8 | bg-background |
| Card | #FFFFFF | bg-card |
| Border | #EAEAEA | border-border |
| Primary Text | #111111 | text-foreground |
| Secondary Text | #858585 | text-secondary |
| Accent | #A4E45B | bg-accent |
| Surface | #F5F5F0 | bg-surface |
| Success | #10B981 | emerald-500 |
| Warning | #F59E0B | amber-500 |
| Error | #EF4444 | rose-500 |

## Accessibility Requirements

- ARIA labels on interactive elements
- Keyboard navigation support
- Focus visible states
- `prefers-reduced-motion` support for animations
- Color contrast minimum 4.5:1 for text