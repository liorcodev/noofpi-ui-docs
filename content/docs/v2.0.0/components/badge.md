---
title: NBadge
description: A small label for statuses, counts and categories.
---

# NBadge

A small label for statuses, counts and categories. It renders a `<span>`, or any element with `as`.

::component-example{name="badge/variants"}
::

## Colors

`color` accepts the `primary` color of your theme and the semantic colors. It works with every
variant.

::component-example{name="badge/colors"}
::

## Sizes

Five sizes from `xs` to `xl`.

::component-example{name="badge/sizes"}
::

## Pill

`pill` fully rounds the ends.

::component-example{name="badge/pill"}
::

## Glass

`glass` adds a glass look that keeps the color of the badge: a light rim, depth, a background blur and a colored shadow. A link or button badge also gets a sheen on hover. `:glass-shadow="false"` removes the drop shadow and the glow.

::component-example{name="badge/glass"}
::

To turn it on for many badges at once, use the `badge` prop of [NConfigProvider](/docs/config-provider#badge-defaults), which also sets their `variant`, `color`, `size`, `pill` and `glassSheen`, or `glass` of the provider. The `button` prop of the provider doesn't apply to badges.

## Icons

Use `icon` for a leading icon and `trailingIcon` for a trailing one. They accept an Iconify class,
any other class, or a Vue component. See [Icons](/docs/icons). A badge without a label is just its
icon.

::component-example{name="badge/icons"}
::

## As a link

Use `as` to render another element or a component, such as an `a`.

::component-example{name="badge/as-link"}
::

## Slots usage

The `leading` and `trailing` slots replace the icons, and the default slot replaces `label`.

::component-example{name="badge/slots"}
::

## API

### Props

| Prop           | Type                                                               | Default   | Description                                                    |
| -------------- | ------------------------------------------------------------------ | --------- | -------------------------------------------------------------- |
| `label`        | `string` `number`                                                  | `-`       | The text of the badge. The default slot works too.             |
| `variant`      | `solid` `outline` `soft` `subtle`                                  | `solid`   | The visual style.                                              |
| `color`        | `primary` `secondary` `neutral` `success` `info` `warning` `error` | `primary` | The color of the variant.                                      |
| `size`         | `xs` `sm` `md` `md-lg` `lg` `xl`                                           | `md`      | The size of the badge.                                         |
| `pill`         | `boolean`                                                          | `false`   | Fully rounds the ends of the badge.                            |
| `glass`        | `boolean`                                                          | `false`   | The glass look. Defaults to `badge.glass` of the provider, then its `glass.enable`. |
| `glassShadow`  | `boolean`                                                          | `true`    | The shadow and glow of the glass look. Defaults to `badge.glassShadow` of the provider, then its `glass.shadow`. |
| `glassSheen`   | `boolean`                                                          | `true`    | The hover sheen of the glass look. Defaults to `badge.glassSheen` of the provider, then its `glass.sheen`. |
| `icon`         | `string` `Component`                                               | `-`       | Leading icon: an Iconify class, another class, or a component. |
| `trailingIcon` | `string` `Component`                                               | `-`       | Trailing icon, same values as `icon`.                          |
| `as`           | `string` `Component`                                               | `span`    | The element or component to render, such as `a`.               |

### Slots

| Slot       | Description                                   |
| ---------- | --------------------------------------------- |
| `default`  | The content of the badge, instead of `label`. |
| `leading`  | Replaces the leading icon.                    |
| `trailing` | Replaces the trailing icon.                   |

## Theming

Size tokens are CSS variables. Override them after the `noofpi-ui` import.

```css
:root {
  --n-badge-h-md: 1.75rem;
}
```

| Variable                | Description                             |
| ----------------------- | --------------------------------------- |
| `--n-badge-h-{size}`    | Height. `md` is `1.5rem`.               |
| `--n-badge-px-{size}`   | Horizontal padding. `md` is `0.625rem`. |
| `--n-badge-fs-{size}`   | Font size. `md` is `0.75rem`.           |
| `--n-badge-icon-{size}` | Icon size. `md` is `0.875rem`.          |

`{size}` is one of `xs` `sm` `md` `md-lg` `lg` `xl`.

## CSS classes

Besides the variables, every part can be styled by its class with plain CSS after the `noofpi-ui` import. The component styles live in `@layer components`, so your unlayered CSS overrides them without `!important`.

- `.n-badge`
- `.n-badge-label`
- `.n-badge-icon`

The state is exposed as attributes, so you can style it without extra classes.

| Attribute | Values |
| --- | --- |
| `data-variant` | `solid` `outline` `soft` `subtle` |
| `data-color` | `neutral` `primary` `success` `secondary` `info` `warning` `error` |
| `data-size` | `xs` `sm` `md` `md-lg` `lg` `xl` |
| `data-pill` | Present when set. |
| `data-lowercase` | Present when set. |
| `data-glass` | Present with `glass`. Contains `flat` without its shadow, and `no-sheen` without the hover sheen. |
