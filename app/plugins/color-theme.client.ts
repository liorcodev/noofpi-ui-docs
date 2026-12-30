import { useTheme } from 'noofpi-ui';

// A stand-in for the `theme.js` of Color Theme Studio, for the live examples of the theme and color
// mode pickers. Each theme is a Tailwind palette for `primary` and optionally one for `secondary`
const THEMES = [
  { name: 'noofpi', color: '#31b87d' },
  { name: 'ocean', color: '#0ea5e9', secondary: '#6366f1', palettes: ['sky', 'indigo'] },
  { name: 'rose', color: '#f43f5e', secondary: '#f59e0b', palettes: ['rose', 'amber'] },
  { name: 'violet', color: '#8b5cf6', palettes: ['violet'] }
];
const SHADES = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950];

export default defineNuxtPlugin(() => {
  const html = document.documentElement;
  let current = 'noofpi';

  function change(name: string) {
    const theme = THEMES.find(item => item.name === name);
    if (!theme) return;
    current = name;
    const [primary, secondary] = theme.palettes ?? [];
    for (const shade of SHADES) {
      for (const [variable, palette] of [
        [`--color-brand-${shade}`, primary],
        [`--ui-secondary-${shade}`, secondary]
      ] as const) {
        if (palette) html.style.setProperty(variable, `var(--color-${palette}-${shade})`);
        else html.style.removeProperty(variable);
      }
    }
    html.dispatchEvent(new Event('themechange'));
  }

  Object.assign(window, {
    ColorTheme: { change, getThemes: () => THEMES, getCurrentTheme: () => current }
  });
  // Applies the saved light/dark mode on every page, not only where a picker is mounted
  useTheme();
});
