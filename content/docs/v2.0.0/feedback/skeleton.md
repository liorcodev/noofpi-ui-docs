---
title: NSkeleton
description: A placeholder that holds the space of content while it loads.
---

# NSkeleton

A pulsing placeholder for content that is still loading. Size it with `width` and `height`.

::component-example{name="skeleton/basic"}
::

## Shapes

`rect` is the default. `circle` uses `width` (or `height`) as its diameter, which suits avatars. `text` renders `lines` lines of text, and the last one is shorter when there is more than one.

::component-example{name="skeleton/shapes"}
::

## While loading

Swap the placeholder for the real content when it arrives. Match the sizes to avoid the page jumping.

::component-example{name="skeleton/loading"}
::

## Animation

The pulse stops with `:animated="false"`, and with a `prefers-reduced-motion` setting.

## Accessibility

A skeleton is hidden from assistive technology with `aria-hidden`, since it carries no content. Give one `label` to announce the loading state: it gets `role="status"` and the label as its accessible name. Label a single placeholder for the whole region rather than every one.

## Sizes

`size` is `sm`, `md`, `md-lg` or `lg`, and `md` is the default. It sets the default height of a `rect`, the height of the lines of `text` and the size of a `circle` through `--n-skeleton-rect-h`, `--n-skeleton-line-h` and `--n-skeleton-circle`, each with `-sm` and `-lg` variants. An explicit `height` or `width` wins. Without a `size` the skeleton follows the [global default size](/docs/config-provider).

## API

### Props

| Prop       | Type                      | Default | Description                                                          |
| ---------- | ------------------------- | ------- | -------------------------------------------------------------------- |
| `shape`    | `text` `rect` `circle`    | `rect`  | The shape of the placeholder.                                        |
| `size`     | `sm` `md` `md-lg` `lg`            | `md`    | The default height or diameter. Follows the global default size.     |
| `width`    | `string` `number`         | `-`     | A CSS length, or pixels for a number. `rect` and `text` default to `100%`. |
| `height`   | `string` `number`         | `-`     | A CSS length, or pixels for a number. Defaults to `1rem` for `rect` and `0.875rem` per `text` line. |
| `lines`    | `number`                  | `1`     | The number of lines. Only for `text`.                                |
| `animated` | `boolean`                 | `true`  | Pulses the placeholder.                                              |
| `label`    | `string`                  | `-`     | Announces the loading state to assistive technology.                 |
| `as`       | `string` `Component`      | `div`   | The element or component to render.                                  |

## Theming

The color is a CSS variable. Override it after the `noofpi-ui` import.

```css
:root {
  --n-skeleton-bg: var(--ui-neutral-300);
}
```

| Variable           | Description                                                                                       |
| ------------------ | ------------------------------------------------------------------------------------------------- |
| `--n-skeleton-bg`  | Color of the placeholder. Defaults to `var(--ui-neutral-200)`, and `var(--ui-neutral-800)` in dark mode. |

## CSS classes

Besides the variables, every part can be styled by its class with plain CSS after the `noofpi-ui` import. The component styles live in `@layer components`, so your unlayered CSS overrides them without `!important`.

- `.n-skeleton`
- `.n-skeleton-line`

The state is exposed as attributes, so you can style it without extra classes.

| Attribute | Values |
| --- | --- |
| `data-size` | `sm` `lg` |
| `data-shape` | `rect` `circle` `text` |
| `data-animated` | Present when set. |
