---
title: NCountry
description: The flag and name of a country, from its ISO code.
---

# NCountry

The flag and the name of a country, from its ISO 3166-1 alpha-2 `code`. It is exported from `noofpi-ui/countries`, like `useCountries`, because it needs the optional peers `i18n-iso-countries` and `@iconify-json/circle-flags`. The flags are inline SVG, so no CSS setup is needed.

```bash
bun add i18n-iso-countries
bun add -d @iconify-json/circle-flags
```

The vite plugin auto-imports `NCountry` when both are installed. Otherwise import it yourself:

```vue
<script setup lang="ts">
import { NCountry } from 'noofpi-ui/countries';
</script>

<template>
  <NCountry code="IL" />
  <NCountry code="IL" locale="he" />
  <NCountry code="FR" flag-only />
  <NCountry code="DE" name-only />
</template>
```

## Name and flag

`locale` is the language of the name, `en` (the default) or `he`. `flagOnly` shows just the flag and `nameOnly` just the name. A code that has no flag shows its name, or the code itself when it is unknown, so a country is never blank.

## Size

`size` is `sm`, `md` or `lg` and sizes the flag and the text together. `iconClass` puts classes on the flag, such as `size-6`, to size it apart from the text, like `iconClass` of `useCountries`.

```vue
<NCountry code="IL" size="lg" />
<NCountry code="IL" icon-class="size-8" />
```

## Accessibility

With `flagOnly` the flag is the whole content, so the country gets `role="img"`, the name as its accessible name and a `title`. Next to the name the flag is decorative and hidden from screen readers.

## API

### Props

| Prop        | Type             | Default | Description                                                               |
| ----------- | ---------------- | ------- | ------------------------------------------------------------------------- |
| `code`      | `string`         | `-`     | The ISO 3166-1 alpha-2 code, such as `IL`. Case doesn't matter.           |
| `locale`    | `en` `he`        | `en`    | The language of the name.                                                 |
| `flagOnly`  | `boolean`        | `false` | Shows just the flag.                                                      |
| `nameOnly`  | `boolean`        | `false` | Shows just the name.                                                      |
| `size`      | `sm` `md` `lg`   | `md`    | The size of the flag and the text.                                        |
| `iconClass` | `string`         | `-`     | Classes put on the flag, such as `size-6`.                                |

## Theming

Size tokens are CSS variables. Override them after the `noofpi-ui` import.

```css
:root {
  --n-country-fs-md: 1.125rem;
}
```

| Variable              | Description                  |
| --------------------- | ---------------------------- |
| `--n-country-fs-{size}` | Font size. `md` is `1rem`. |

`{size}` is one of `sm` `md` `lg`.

## CSS classes

Every part can be styled by its class with plain CSS after the `noofpi-ui` import. The component styles live in `@layer components`, so your unlayered CSS overrides them without `!important`.

- `.n-country`
- `.n-country-flag`
- `.n-country-name`

| Attribute   | Values           |
| ----------- | ---------------- |
| `data-size` | `sm` `md` `lg`   |
