---
title: NScrollToTop
description: A floating button that scrolls back to the top.
---

# NScrollToTop

A floating button that appears once the page is scrolled and smoothly scrolls back to the top. Mount it once, for example in `app.vue`.

::component-example{name="scroll-to-top/basic"}
::

The button is fixed to the viewport. It shows after the page has scrolled past `threshold` pixels, which is `400` by default. The examples on this page use `threshold` `0`, so it appears as soon as you scroll. Scroll this page down a bit to see it in the bottom-right corner.

## Scroll containers

It follows the window, and also a scroll container that covers most of the viewport, as in `NDashboard` where the content scrolls instead of the window. The button then scrolls that container back to the top. Small scrollers such as tables, menus and dialogs are ignored.

## Customizing

Other attributes such as `color`, `variant`, `size`, `shape` and `class` go to the underlying `NButton`. Change `icon` and `label`, which is both the accessible name and the tooltip. Here a utility class moves the button up so it doesn't cover the first one.

::component-example{name="scroll-to-top/styled"}
::

`glass` gives the button a glass look, and `glassShadow` set to `false` removes its shadow. Set them for many controls with `glass` of [NConfigProvider](/docs/config-provider#glass-look), or with its `scrollToTop` prop, which also sets `variant`, `color`, `size`, `shape` and `glassLift`.

```vue
<NScrollToTop glass />
```

## API

### Props

| Prop        | Type                 | Default             | Description                                                    |
| ----------- | -------------------- | ------------------- | -------------------------------------------------------------- |
| `threshold` | `number`             | `400`               | The number of pixels scrolled before the button shows up.      |
| `label`     | `string`             | `Scroll to top`     | The accessible name and tooltip of the button.                 |
| `icon`      | `string` `Component` | `i-lucide-arrow-up` | The icon: an Iconify class, another class, or a component.     |
| `smooth`    | `boolean`            | `true`              | Animates the scroll instead of jumping to the top.             |
| `glass`     | `boolean`            | `false`             | The glass look.                                                |
| `glassShadow` | `boolean`          | `true`              | `false` removes the shadow of the glass look.                  |
| `glassSheen` | `boolean`           | `true`              | `false` removes the hover sheen of the glass look.             |

Any other attribute is passed to [NButton](/docs/components/button).

## Theming

Override the tokens after the `noofpi-ui` import.

```css
:root {
  --n-scroll-to-top-inset: 2rem;
}
```

| Variable                   | Description                                                   |
| -------------------------- | ------------------------------------------------------------- |
| `--n-scroll-to-top-inset`  | Distance from the bottom and end edges of the viewport. Default `1.5rem`. |
| `--n-scroll-to-top-z`      | `z-index` of the button. Default `50`.                        |

## CSS classes

Besides the variables, every part can be styled by its class with plain CSS after the `noofpi-ui` import. The component styles live in `@layer components`, so your unlayered CSS overrides them without `!important`.

- `.n-scroll-to-top`
- `.n-scroll-to-top-enter-active`
- `.n-scroll-to-top-leave-active`
- `.n-scroll-to-top-enter-from`
- `.n-scroll-to-top-leave-to`
