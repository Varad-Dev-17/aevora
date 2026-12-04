# Design: Aevora

The locked system. Every Hallmark run reads this first and pages share it. Change it on purpose; the file is the rule.

## System
- Genre: editorial
- Shape of the first page: Split Studio
- Theme: brand (Aevora warm parchment, charcoal ink, and sandstone palette, kept per user direction)
- Axes: light/high-contrast-serif/warm · posture: restrained

## Tokens
`tokens.css` is the source of truth. The roles:
```css
:root {
  --color-paper: oklch(97.9% 0.006 80);  --color-paper-2: oklch(95.3% 0.01 75);  --color-paper-3: oklch(89.8% 0.022 65);
  --color-ink: oklch(22.5% 0.005 70);  --color-ink-2: oklch(37% 0.014 70);  --color-muted: oklch(48% 0.018 72);  --color-rule: oklch(88% 0.014 75);
  --color-accent: oklch(54% 0.038 68);  --color-accent-ink: oklch(98% 0.006 80);  --color-focus: oklch(36% 0.045 68);
  --font-display: "Playfair Display", Georgia, serif;  --font-body: "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;  --font-outlier: "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  --radius-card: 2px;  --radius-pill: 2px;  --rule-hair: 1px;  --shadow-card: 0 1px 2px oklch(22% 0.01 70 / 0.05);
}
```
The spacing scale, the type scale, the easings and the durations are the scaffold's and live in `tokens.css`.

## Controls
- Primary: `--color-ink` fill with `--color-paper` text · 2px radius · 48px height
- Secondary: 1px `--color-rule-2` outline · 2px radius · 48px height
- Links: 1px `--color-rule-2` underline at `0.2em` offset, shifting to `--color-ink` at `2px` on hover

## Motion
- Character: calm; state transitions on colour, border, and underline thickness only; under reduced motion everything ends at once.

## Exports
`tokens.css` and `base.css` in `src/`, imported below `@import "tailwindcss"` in `src/index.css`.
