---
title: NCard and NStat
description: A content container and a statistic block.
---

# NCard and NStat

`NCard` is a container with optional media, header and footer sections. `NStat` shows a labeled
number with an icon and a trend.

::component-example{name="card/basic"}
::

## Variants

`variant` sets the visual style. The default is `outline`.

::component-example{name="card/variants"}
::

## Colors

`color` tints the variant. It defaults to `neutral`, and it affects the border, background and
header and footer dividers.

::component-example{name="card/colors"}
::

## Media

The `media` slot renders edge to edge above the padded content. Put an image or a video in it, which
is stretched to fill the width.

::component-example{name="card/media"}
::

## As a link

Use `as` to render another element, for example a clickable card with `as="a"`.

::component-example{name="card/as-link"}
::

## Stat

`NStat` shows a `label`, a `value` and a `description`. `icon` adds a tinted tile, and `trend` adds
an arrow and colors the description. Put it in an `NCard` for a boxed look.

::component-example{name="card/stat"}
::

## Stat slots

The `label`, default and `description` slots replace the matching text, and `icon` replaces the
tile.

::component-example{name="card/stat-slots"}
::

`NCard` takes `size` as well (`sm`, `md`, `md-lg` or `lg`, default `md`). It sets the padding through `--n-card-p`, with `--n-card-p-sm` (`1rem`) and `--n-card-p-lg` (`1.5rem`).

## Stat sizes

`NStat` takes `size` (`sm`, `md`, `md-lg` or `lg`, default `md`) for the label, the value and the description. Without it, the stat follows the [global default size](/docs/config-provider).

```vue
<NStat label="Revenue" value="$12,400" size="sm" />
```

## API

### NCard props

| Prop      | Type                                                               | Default   | Description                                                   |
| --------- | ------------------------------------------------------------------ | --------- | ------------------------------------------------------------- |
| `variant` | `outline` `solid` `soft` `subtle`                                  | `outline` | The visual style.                                             |
| `size`    | `sm` `md` `md-lg` `lg`                                             | `md`      | The padding of the header, content and footer. Follows the global default size. |
| `color`   | `primary` `secondary` `neutral` `success` `info` `warning` `error` | `neutral` | The color of the variant.                                     |
| `as`      | `string` `Component`                                               | `div`     | The element or component to render, such as `article` or `a`. |

### NCard slots

| Slot      | Description                                                   |
| --------- | ------------------------------------------------------------- |
| `default` | The padded content of the card.                               |
| `media`   | Edge to edge content above everything else, such as an image. |
| `header`  | A padded section above the content, separated by a line.      |
| `footer`  | A padded section below the content, separated by a line.      |

### NStat props

| Prop          | Type                                                               | Default   | Description                                                              |
| ------------- | ------------------------------------------------------------------ | --------- | ------------------------------------------------------------------------ |
| `label`       | `string`                                                           | `-`       | The muted name of the statistic.                                         |
| `value`       | `string` `number`                                                  | `-`       | The main value.                                                          |
| `description` | `string`                                                           | `-`       | The text under the value, such as the change since last month.           |
| `icon`        | `string` `Component`                                               | `-`       | An Iconify class, another class, or a component, shown in a tinted tile. |
| `color`       | `primary` `secondary` `neutral` `success` `info` `warning` `error` | `primary` | The color of the icon tile.                                              |
| `size`        | `sm` `md` `md-lg` `lg`                                             | `md`      | The size of the text and the value. Follows the global default size.     |
| `trend`       | `up` `down` `neutral`                                              | `-`       | Adds an arrow before the description and colors it for `up` and `down`.  |
| `as`          | `string` `Component`                                               | `div`     | The element or component to render.                                      |

### NStat slots

| Slot          | Description                                |
| ------------- | ------------------------------------------ |
| `default`     | The value, instead of `value`.             |
| `label`       | The label, instead of `label`.             |
| `icon`        | Replaces the icon tile.                    |
| `description` | The description, instead of `description`. |

## Theming

`NCard` padding is a CSS variable. Override it after the `noofpi-ui` import.

```css
:root {
  --n-card-p: 1rem;
}
```

| Variable     | Description                                                              |
| ------------ | ------------------------------------------------------------------------ |
| `--n-card-p` | The padding of the header, content and footer. The default is `1.25rem`. |

`NStat` text sizes are CSS variables as well, each with `-sm` and `-lg` variants for `size`:

| Variable             | Description                                                      |
| -------------------- | ---------------------------------------------------------------- |
| `--n-stat-label-fs`  | Font size of the label. The default is `0.875rem`.               |
| `--n-stat-value-fs`  | Font size of the value. The default is `1.875rem`.               |
| `--n-stat-value-lh`  | Line height of the value. The default is `2.25rem`.              |
| `--n-stat-desc-fs`   | Font size of the description. The default is `0.875rem`.         |

## CSS classes

Besides the variables, every part can be styled by its class with plain CSS after the `noofpi-ui` import. The component styles live in `@layer components`, so your unlayered CSS overrides them without `!important`.

- `.n-card`
- `.n-stat`
- `.n-card-media`
- `.n-card-header`
- `.n-card-body`
- `.n-card-footer`
- `.n-stat-head`
- `.n-stat-label`
- `.n-stat-icon`
- `.n-stat-value`
- `.n-stat-description`
- `.n-stat-trend`

The state is exposed as attributes, so you can style it without extra classes.

| Attribute | Values |
| --- | --- |
| `data-size` | `sm` `lg` |
| `data-variant` | `outline` `solid` `soft` `subtle` |
| `data-color` | `primary` `neutral` `success` `secondary` `info` `warning` `error` |
| `data-trend` | `up` `down` |
