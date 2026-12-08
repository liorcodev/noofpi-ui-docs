---
title: NParallax
description: Moves its content at another pace than the page.
---

# NParallax

Wraps content and moves it at another pace than the page while you scroll, so it looks nearer or farther away.

::component-example{name="parallax/basic"}
::

## Speed

`speed` is from `-1` to `1`. A positive value lags behind the page, so the content looks slower, and a negative value runs ahead, so it looks faster. `0` doesn't move it. The content is at its place when it is in the middle of the screen.

## Axis

`axis` is `y` (the default) or `x`. On the `x` axis the content moves sideways as the page scrolls, so give it room, for example in a parent with `overflow: hidden`.

::component-example{name="parallax/axis"}
::

## Notes

The effect follows the scroll of the page. A panel of your own with `overflow: auto` is not tracked.

## API

### Props

| Prop    | Type                 | Default | Description                                                           |
| ------- | -------------------- | ------- | --------------------------------------------------------------------- |
| `speed` | `number`             | `0.2`   | From `-1` to `1`. Positive lags behind the page, negative runs ahead. |
| `axis`  | `y` `x`              | `y`     | The direction of the move.                                            |
| `as`    | `string` `Component` | `div`   | The element or component to render.                                   |

### Slots

| Slot      | Description             |
| --------- | ----------------------- |
| `default` | The content to move.    |

The list of values is exported as `PARALLAX_AXES`.

## CSS classes

Every part can be styled by its class with plain CSS after the `noofpi-ui` import. The component styles live in `@layer components`, so your unlayered CSS overrides them without `!important`.

- `.n-parallax`
- `.n-parallax-layer`

The component moves the inner layer with the variable `--n-parallax-offset`, so the wrapper keeps its place in the layout.

| Attribute   | Values  |
| ----------- | ------- |
| `data-axis` | `y` `x` |

## Accessibility

Moving content can bother some users, so keep it decorative. With `prefers-reduced-motion` the content doesn't move.
