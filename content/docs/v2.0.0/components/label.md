---
title: NLabel
description: A small text label with icons, a color and a size.
---

# NLabel

A small text label for captioning anything: a value, a section, a field of a card. It renders a `<span>`, or any element with `as`. For statuses, counts and categories in a box, use [NBadge](/docs/components/badge).

::component-example{name="label/basic"}
::

## Colors

`color` is the color of the text. The default `neutral` is a muted grey, and the other colors follow your theme.

::component-example{name="label/colors"}
::

## Icons

Use `icon` for a leading icon and `trailingIcon` for a trailing one. They accept an Iconify class, any other class, or a Vue component. See [Icons](/docs/icons).

::component-example{name="label/icons"}
::

## Uppercase

`uppercase` sets small capitals with wide letter spacing, which suits the heading of a section. Use `as` to render a heading element.

::component-example{name="label/uppercase"}
::

## Slots usage

The `leading` and `trailing` slots replace the icons, and the default slot replaces `label`.

::component-example{name="label/slots"}
::

## API

### Props

| Prop           | Type                                                               | Default   | Description                                                    |
| -------------- | ------------------------------------------------------------------ | --------- | -------------------------------------------------------------- |
| `label`        | `string` `number`                                                  | `-`       | The text of the label. The default slot works too.             |
| `color`        | `primary` `secondary` `neutral` `success` `info` `warning` `error` | `neutral` | The color of the text.                                         |
| `size`         | `sm` `md` `md-lg` `lg`                                                     | `md`      | The size of the text. Follows the global default size.         |
| `uppercase`    | `boolean`                                                          | `false`   | Small capitals with wide letter spacing.                       |
| `icon`         | `string` `Component`                                               | `-`       | Leading icon: an Iconify class, another class, or a component. |
| `trailingIcon` | `string` `Component`                                               | `-`       | Trailing icon, same values as `icon`.                          |
| `as`           | `string` `Component`                                               | `span`    | The element or component to render, such as `h3`.              |

### Slots

| Slot       | Description                                   |
| ---------- | --------------------------------------------- |
| `default`  | The content of the label, instead of `label`. |
| `leading`  | Replaces the leading icon.                    |
| `trailing` | Replaces the trailing icon.                   |

## Theming

Font sizes are CSS variables. Override them after the `noofpi-ui` import.

```css
:root {
  --n-label-fs-md: 0.875rem;
}
```

| Variable              | Description                     |
| --------------------- | ------------------------------- |
| `--n-label-fs-{size}` | Font size. `md` is `0.8125rem`. |

`{size}` is one of `sm` `md` `md-lg` `lg`.

## CSS classes

Besides the variables, every part can be styled by its class with plain CSS after the `noofpi-ui` import. The component styles live in `@layer components`, so your unlayered CSS overrides them without `!important`.

- `.n-label`
- `.n-label-text`
- `.n-label-icon`

The state is exposed as attributes, so you can style it without extra classes.

| Attribute | Values |
| --- | --- |
| `data-size` | `sm` `md` `md-lg` `lg` |
| `data-color` | `neutral` `primary` `success` `secondary` `info` `warning` `error` |
| `data-uppercase` | Present when set. |
