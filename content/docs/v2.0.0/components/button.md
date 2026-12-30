---
title: NButton
description: A button with variants, colors, sizes, shapes, icons and responsive props.
---

# NButton

A button for actions and navigation. It renders a `<button>`, or a link with `as="a"`.

::component-example{name="button/variants"}
::

## Variants

The `soft` variant uses the same gentle tint as a soft badge. Hover and press states become
progressively stronger without reaching the visual weight of a solid button.

## Colors

`color` accepts the `primary` color of your theme and the semantic colors. It works with every
variant.

::component-example{name="button/colors"}
::

## Glass

`glass` is an opt-in glass look that keeps the color of the button and adds a light rim, depth, a background blur, a colored shadow and a sheen on hover. It applies to the `solid`, `soft`, `subtle` and `outline` variants; `ghost` and `link` stay flat. The lift and the sheen on hover are off with `prefers-reduced-motion`.

::component-example{name="button/glass"}
::

`glassShadow` set to `false` removes the drop shadow and the glow, and keeps the rim, blur and gradient.

::component-example{name="button/glass-shadow"}
::

`glassLift` set to `false` stops the button lifting 1px on hover, and keeps the rest of the look.

::component-example{name="button/glass-lift"}
::

To turn it on for many buttons at once, use the `button` prop of [NConfigProvider](/docs/config-provider#button-defaults). It applies to buttons only; `glass` of the provider turns it on for every control with the glass look.

## Sizes

Eight sizes from `xxs` to `xxl`.

::component-example{name="button/sizes"}
::

## Shapes

::component-example{name="button/shapes"}
::

A button without a label is a square around its icon, or a circle with `shape="circle"`. Give it an
`aria-label`.

## Icons

Use `icon` for a leading icon and `trailingIcon` for a trailing one. They accept an Iconify class,
any other class, or a Vue component. See [Icons](/docs/icons).

::component-example{name="button/icons"}
::

## Loading

`loading` replaces the leading icon with a spinner and disables the button.

::component-example{name="button/loading"}
::

## As a link

Use `as` to render another element or a component such as `NoofpiLink`.

::component-example{name="button/as-link"}
::

## Tooltip

`tooltip` wraps the button in an [NTooltip](/docs/feedback/tooltip). It takes the text, or an object of `NTooltip` props such as `{ text, placement, delay }`. The tooltip also shows while the button is disabled, so it can say why. An empty text shows no tooltip, so it can follow the state. Without the prop nothing changes.

::component-example{name="button/tooltip" height="200px"}
::

An icon-only button still needs an `aria-label`: the tooltip is a hint for sighted users and doesn't name the button.

## Responsive

`size`, `shape` and `block` take a value per Tailwind breakpoint. It is mobile first, and `base` is
below `sm`. Resize the window to see this one change.

::component-example{name="button/responsive"}
::

## Accessibility

An icon-only button has no accessible name, so give it an `aria-label` or `aria-labelledby`. In development `NButton` logs a warning when it has an icon but no label and neither attribute.

## API

### Props

The defaults of `variant`, `color`, `size`, `shape`, `glass`, `glassShadow`, `glassSheen` and `glassLift` can be changed by the `button` prop of [NConfigProvider](/docs/config-provider#button-defaults).

| Prop           | Type                                                               | Default   | Description                                                      |
| -------------- | ------------------------------------------------------------------ | --------- | ---------------------------------------------------------------- |
| `label`        | `string`                                                           | `-`       | The text of the button. The default slot works too.              |
| `variant`      | `solid` `outline` `soft` `subtle` `ghost` `link`                   | `solid`   | The visual style.                                                |
| `color`        | `primary` `secondary` `neutral` `success` `info` `warning` `error` | `primary` | The color of the variant.                                        |
| `size`         | `xxs` `xs` `sm` `md` `md-lg` `lg` `xl` `xxl`                               | `md`      | The size. Responsive.                                            |
| `shape`        | `rounded` `square` `pill` `circle`                                 | `rounded` | The corner shape. Responsive.                                    |
| `glass`        | `boolean`                                                          | `false`   | A glass look on top of the variant's colors. `ghost` and `link` stay flat. |
| `glassShadow`  | `boolean`                                                          | `true`    | `false` removes the drop shadow and the glow of the glass look.  |
| `glassSheen`   | `boolean`                                                          | `true`    | `false` removes the hover sheen of the glass look.               |
| `glassLift`    | `boolean`                                                          | `true`    | `false` stops a glass button lifting 1px on hover.               |
| `block`        | `boolean`                                                          | `false`   | Makes the button full width. Responsive.                         |
| `icon`         | `string` `Component`                                               | `-`       | Leading icon: an Iconify class, another class, or a component.   |
| `trailingIcon` | `string` `Component`                                               | `-`       | Trailing icon, same values as `icon`.                            |
| `loading`      | `boolean`                                                          | `false`   | Shows a spinner instead of the leading icon and disables it.     |
| `loadingIcon`  | `string` `Component`                                               | `-`       | Replaces the built-in spinner.                                   |
| `disabled`     | `boolean`                                                          | `false`   | Disables the button.                                             |
| `tooltip`      | `string` `ButtonTooltip`                                           | `-`       | A tooltip text, or an object of `NTooltip` props (`text`, `placement`, `delay`, ...). An empty text shows none. |
| `as`           | `string` `Component`                                               | `button`  | The element or component to render, such as `a` or `NoofpiLink`. |

### Slots

| Slot       | Description                                    |
| ---------- | ---------------------------------------------- |
| `default`  | The content of the button, instead of `label`. |
| `leading`  | Replaces the leading icon.                     |
| `trailing` | Replaces the trailing icon.                    |

## Theming

Size tokens are CSS variables. Override them after the `noofpi-ui` import.

```css
:root {
  --n-btn-h-md: 3rem;
}
```

| Variable              | Description                                           |
| --------------------- | ----------------------------------------------------- |
| `--n-btn-h-{size}`    | Height. `sm` is `1.75rem`, `md` is `2.25rem`, `md-lg` is `2.5rem` and `lg` is `2.75rem`.              |
| `--n-btn-px-{size}`   | Horizontal padding. `sm` is `0.625rem`, `md` is `0.75rem`, `md-lg` is `0.8125rem` and `lg` is `0.875rem`. |
| `--n-btn-fs-{size}`   | Font size. `md` is `0.875rem`.                        |
| `--n-btn-gap-{size}`  | Gap between the icon and the label. `md` is `0.5rem`. |
| `--n-btn-icon-{size}` | Icon size. `md` is `1.125rem`.                        |

`{size}` is one of `xxs` `xs` `sm` `md` `md-lg` `lg` `xl` `xxl`.

## CSS classes

Besides the variables, every part can be styled by its class with plain CSS after the `noofpi-ui` import. The component styles live in `@layer components`, so your unlayered CSS overrides them without `!important`.

- `.n-button`
- `.n-button-label`
- `.n-block`
- `.n-inline`
- `.n-button-icon`
- `.n-spin`

The state is exposed as attributes, so you can style it without extra classes.

| Attribute | Values |
| --- | --- |
| `data-variant` | `solid` `outline` `soft` `subtle` `ghost` `link` |
| `data-color` | `neutral` `primary` `success` `secondary` `info` `warning` `error` |
| `data-glass` | Present with `glass`, `flat` without its shadow, `no-sheen` without its sheen. |
| `data-no-lift` | Present with `glass` and `:glass-lift="false"`. |
| `data-icon-only` | Present when set. |
| `data-lowercase` | Present when set. |
| `data-loading` | Present when set. |
