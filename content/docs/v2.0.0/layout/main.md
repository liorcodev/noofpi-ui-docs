---
title: NMain
description: The semantic main landmark of a page, aligned with NHeader and NFooter.
---

# NMain

Renders the `<main>` element that holds the primary content of a page. By default it is limited to a maximum width and centered, so it lines up with [NHeader](/docs/layout/header) and [NFooter](/docs/layout/footer).

::component-example{name="main/basic"}
::

## Full width

`container` set to `false` removes the width limit and the horizontal padding, so the content spans its parent.

::component-example{name="main/full-width"}
::

## Full height

`fullHeightSubtract` makes it at least as tall as the screen, so a short page still pushes its footer down. `"none"` is the full height, and `"header"` is the height less the [NHeader](/docs/layout/header) before it, following the header's size and border.

```vue
<NHeader title="Acme" />
<NMain full-height-subtract="header">...</NMain>
<NFooter copyright="© 2026 Acme" />
```

## Accessibility

`main` is a landmark that screen reader users can jump to. Use one per page, outside any `header`, `footer`, `nav` or `aside`. `NDashboard` already renders its own `main`, so don't wrap its content in an `NMain`.

Attributes fall through to the element, so `id="main"` makes a skip link target.

## Sizes

`size` is `sm`, `md`, `md-lg` or `lg`, and `md` is the default. It sets the horizontal padding with `container` through `--n-main-px` (`1rem`, `1.5rem` and `2rem`, with `-sm` and `-lg` variants). Without a `size` the page follows the [global default size](/docs/config-provider).

## API

### Props

| Prop        | Type      | Default | Description                                                                      |
| ----------- | --------- | ------- | -------------------------------------------------------------------------------- |
| `container` | `boolean` | `true`  | Keeps the content within `--n-main-max-w`, centered, with `--n-main-px` padding. |
| `size`      | `sm` `md` `md-lg` `lg` | `md` | The horizontal padding. Follows the global default size.                         |
| `fullHeightSubtract` | `none` `header` | `-` | Makes it at least as tall as the screen: the full height, or less the `NHeader` before it. |

### Slots

| Slot      | Description              |
| --------- | ------------------------ |
| `default` | The content of the page. |

## Theming

```css
:root {
  --n-main-py: 3rem;
}
```

| Variable         | Description                                              |
| ---------------- | -------------------------------------------------------- |
| `--n-main-max-w` | Maximum content width with `container`. Default `80rem`. |
| `--n-main-px`    | Horizontal padding with `container`. Default `1.5rem`.   |
| `--n-main-py`    | Vertical padding. Default `0`.                           |

## CSS classes

Besides the variables, every part can be styled by its class with plain CSS after the `noofpi-ui` import. The component styles live in `@layer components`, so your unlayered CSS overrides them without `!important`.

- `.n-main`

The state is exposed as attributes, so you can style it without extra classes.

| Attribute | Values |
| --- | --- |
| `data-size` | `sm` `lg` |
| `data-container` | Present when set. |
| `data-full-height` | `none` `header` |
