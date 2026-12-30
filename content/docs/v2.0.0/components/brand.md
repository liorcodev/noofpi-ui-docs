---
title: NBrand
description: A logo image beside the brand name.
---

# NBrand

A logo beside the name of the brand, for a header, a footer or a sign-in page. The logo stays vertically centered. It renders a `<div>`, an `<a>` with `to`, or any element or component with `as`.

::component-example{name="brand/basic"}
::

The alt text of the logo is empty by default, so set `alt` when there is no `text`.

## Align

`align` moves the text beside the logo: `start`, `center` (default) or `end`.

::component-example{name="brand/align"}
::

## Colored characters

`chars` colors or styles parts of `text`, by position or by the text itself. It takes one range or several, and where ranges overlap, the first one wins.

- `{ from: 3, to: 5 }` is counted like `slice`: from 0, and negative numbers count from the end. Without `to`, it takes the rest of the text.
- `{ match: 'BR' }` takes every occurrence of this text, and it is case-sensitive.

A range uses the `primary` color unless it has a `color`. Use `class` for a color that isn't a theme color.

::component-example{name="brand/chars"}
::

## Sizes

`size` is `sm`, `md`, `md-lg` or `lg`. `logoSize` sets the height of the logo alone, as a CSS length. The width follows, and a wide logo shrinks to fit a narrow screen.

::component-example{name="brand/sizes"}
::

## Link and reverse

`to` renders a link, and `reverse` puts the logo after the text.

::component-example{name="brand/link"}
::

To navigate without a full page load, pass your link component as `as`:

```vue
<NBrand :as="NoofpiLink" to="/" logo="/logo.svg" text="Acme" />
```

## Dark mode

`logoDark` is the logo to show in dark mode. Without it, `logo` is used in both modes.

```vue
<NBrand logo="/logo.svg" logo-dark="/logo-dark.svg" text="Acme" />
```

## Slots

The `logo` slot replaces the images, and the default slot replaces the text. `chars` doesn't apply to the default slot.

```vue
<NBrand>
  <template #logo>
    <NIcon name="i-lucide-rocket" />
  </template>
  Acme
</NBrand>
```

## API

### Props

| Prop       | Type                          | Default    | Description                                                              |
| ---------- | ----------------------------- | ---------- | ------------------------------------------------------------------------ |
| `logo`     | `string`                      | `-`        | URL of the logo image.                                                   |
| `logoDark` | `string`                      | `-`        | URL of the logo in dark mode. Needs `logo`.                              |
| `logoSize` | `string`                      | `-`        | Height of the logo, such as `4rem`. Without it, the one of `size`.       |
| `alt`      | `string`                      | `''`       | Alt text of the logo.                                                    |
| `text`     | `string`                      | `-`        | Name of the brand.                                                       |
| `align`    | `start` `center` `end`        | `center`   | Vertical position of the text beside the logo.                           |
| `chars`    | `BrandChars` `BrandChars[]`   | `-`        | Characters of `text` to color or style.                                  |
| `reverse`  | `boolean`                     | `false`    | Puts the logo after the text.                                            |
| `size`     | `sm` `md` `md-lg` `lg`                | `md`       | The size of the logo and the text. Follows the global default size.      |
| `as`       | `string` `Component`          | `-`        | The element or component to render. Without it, `a` with `to`, else `div`. |
| `to`       | `string`                      | `-`        | Link target: the `href` of an `a`, the `to` of a link component.         |

### BrandChars

A range has either `from` or `match`.

| Key     | Type                                                               | Default   | Description                                      |
| ------- | ------------------------------------------------------------------ | --------- | ------------------------------------------------ |
| `from`  | `number`                                                           | `-`       | First character of the range.                    |
| `to`    | `number`                                                           | `-`       | Character to stop before. Only with `from`.      |
| `match` | `string`                                                           | `-`       | Text to color wherever it appears.               |
| `color` | `primary` `secondary` `neutral` `success` `info` `warning` `error` | `primary` | The color of the characters.                     |
| `class` | `string`                                                           | `-`       | Extra classes for the characters.                |

### Slots

| Slot      | Description               |
| --------- | ------------------------- |
| `default` | Replaces the `text`.      |
| `logo`    | Replaces the logo images. |

## Theming

Size tokens are CSS variables. Override them after the `noofpi-ui` import.

```css
:root {
  --n-brand-logo-md: 2.25rem;
}
```

| Variable              | Description                        |
| --------------------- | ---------------------------------- |
| `--n-brand-logo-{size}` | Height of the logo. `md` is `2rem`. |
| `--n-brand-fs-{size}` | Font size. `md` is `1.5rem`.       |

`{size}` is one of `sm` `md` `md-lg` `lg`.

## CSS classes

Besides the variables, every part can be styled by its class with plain CSS after the `noofpi-ui` import. The component styles live in `@layer components`, so your unlayered CSS overrides them without `!important`.

- `.n-brand`
- `.n-brand-logo`
- `.n-brand-image`
- `.n-brand-text`
- `.n-brand-chars`

The state is exposed as attributes, so you can style it without extra classes.

| Attribute      | Values                                                                                 |
| -------------- | -------------------------------------------------------------------------------------- |
| `data-size`    | `sm` `md` `md-lg` `lg`                                                                         |
| `data-align`   | `start` `center` `end`                                                                 |
| `data-reverse` | Present when set.                                                                      |
| `data-color`   | On `.n-brand-chars`: `neutral` `primary` `success` `secondary` `info` `warning` `error` |
| `data-mode`    | On `.n-brand-image` with `logoDark`: `light` `dark`                                    |
