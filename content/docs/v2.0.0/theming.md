---
title: Theming
description: Theme every component with Color Theme Studio or plain CSS variables.
---

# Theming

noofpi-ui is themed with CSS variables, the same idea as Nuxt UI's `--ui-*`. There is no config
file: override a variable in your CSS after the `noofpi-ui` import.

## Color Theme Studio

`primary` is wired to the `--color-theme-50` to `--color-theme-950` variables of
[Color Theme Studio](https://liorcodev.github.io/color-theme-studio). Dropping the exported
`theme.css` into your CSS themes every component. `ColorTheme.change("ocean-blue")` (the
`.theme.<name>` class on `<html>`) re-themes them live.

Without a theme file, `primary` is the noofpi brand green (`#effaf5` to `#0a2a1f`, 500 is
`#31b87d`).

`secondary` follows `--color-theme-secondary-50` to `--color-theme-secondary-950`, which the studio
exports when you set a secondary color (Auto: derived from the primary hue, or Manual: you pick it).
It switches with `ColorTheme.change(...)` like `primary`. Without them, `secondary` is Tailwind blue.

## Override variables

Plain CSS after the import. You can also scope it to a subtree, as in the live example.

```css
:root {
  --ui-radius: 0.75rem;
  --ui-primary-500: var(--color-brand-500);
  --ui-success-500: #16a34a;
  --n-btn-h-md: 3rem;
}
```

::component-example{name="theming/override"}
::

| Variable            | Description                                                                         |
| ------------------- | ----------------------------------------------------------------------------------- |
| `--ui-radius`       | Corner radius of rounded shapes.                                                    |
| `--ui-primary-*`    | The `primary` shades `50` to `950`. Use it for a studio export with another prefix. |
| `--ui-secondary-*`  | The `secondary` shades. Follows the studio's secondary, blue by default.            |
| `--ui-neutral-*`    | The `neutral` shades.                                                               |
| `--ui-hover`        | Background of hovered items. Default `--ui-neutral-100`, `--ui-neutral-800` in dark mode. |
| `--ui-success-*`    | The `success` shades. `info`, `warning` and `error` work the same way.              |
| `--n-<component>-*` | Component tokens such as sizes, colors and spacing. See each component page.        |

## Hover color

`--ui-hover` is the gray behind hovered items. `NMenu`, `NSelect`, `NTree`, `NCommandPalette`,
`NCalendar` and the date pickers, `NPagination`, the `NCarousel` controls, the `NNumberInput`
buttons, `NSidebar` and `NHeader` links use it, so one line changes them all. Each of them also has
its own token, such as `--n-menu-hover`, `--n-sidebar-hover` and `--n-header-hover`, to change just
that component.

```css
:root {
  --ui-hover: #eef2ff;
}
```

## Scrollbar space

The page reserves the space of the scrollbar (`scrollbar-gutter: stable` on `:root`), so the layout
does not shift when a scrollbar appears or disappears. To turn it off, set
`:root { scrollbar-gutter: auto; }` after the import.

## Light/dark mode and themes

Point the plugin at the `theme.js` and `theme.d.ts` exported by Color Theme Studio, and keep importing its `theme.css`:

```ts
noofpiUi({
  colorMode: {
    themeJs: 'app/assets/theme.js',
    themeTypes: 'app/assets/theme.d.ts' // optional, types the theme names
  }
});
```

The saved or system light/dark mode and the saved theme are applied before first paint.

`useTheme` reads and changes them:

```ts
import { useTheme } from 'noofpi-ui';

const { mode, isDark, theme, themes, setTheme } = useTheme();

mode.value = 'dark'; // 'light', 'dark' or 'system'
setTheme('ocean-blue');
```

| Returned   | Type                    | Description                                                  |
| ---------- | ----------------------- | ------------------------------------------------------------ |
| `mode`     | `'light'` `'dark'` `'system'` | The selected setting, writable.                        |
| `isDark`   | `boolean`               | Whether dark mode is applied.                                |
| `theme`    | `ThemeName` `undefined` | The current theme, writable. `undefined` without a `theme.js`. |
| `themes`   | `ThemeInfo[]`           | The themes of `theme.js`: `name`, `color` and `secondary`.   |
| `setTheme` | `(name) => void`        | Changes the theme.                                           |

In a component the saved choices are read once it is mounted, so the first render matches the server.

[NThemePicker](/docs/components/theme-picker) and [NColorModePicker](/docs/components/color-mode-picker) are ready-made controls for them.

## Default size

Components with a `size` use `md` unless you pass another one. To change it everywhere, set a
default size once. See [Config Provider](/docs/config-provider).

## Tailwind colors

The shades are also Tailwind colors, so `bg-primary-500`, `text-primary-700` and
`border-primary-300` work anywhere in your app.

::component-example{name="theming/utilities"}
::

Component styles live in `@layer components`, so any Tailwind utility on the element, such as
`class="rounded-full"`, wins.

## Dark mode

Dark mode follows Tailwind's `dark` variant. `useTheme` and the `colorMode` option use a `.dark` class on `<html>`, so with them add:

```css
@custom-variant dark (&:where(.dark, .dark *));
```
