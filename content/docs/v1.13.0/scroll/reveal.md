---
title: NScrollReveal
description: Shows its content with an effect as it scrolls into view.
---

# NScrollReveal

Wraps content and shows it with an effect, such as fading in or sliding up, as it scrolls into view. The content stays visible when scripts don't run, and `prefers-reduced-motion` shows it at once.

::component-example{name="scroll-reveal/basic"}
::

## Effects

`effect` is `fade`, `slide-up`, `slide-down`, `slide-left`, `slide-right`, `scale` or `blur`. The default is `slide-up`. `duration` and `delay` are in milliseconds.

::component-example{name="scroll-reveal/effects"}
::

## Stagger

`stagger` reveals each direct child of the wrapper in turn, this many milliseconds after the previous one. Without it the wrapper is revealed as one.

::component-example{name="scroll-reveal/stagger"}
::

## Once or every time

The content is revealed once by default. With `once` set to `false` it hides again when it leaves the view and plays again when it returns. `threshold` is the share of the content, from `0` to `1`, that must be in view. The reveal starts a little above the bottom edge of the screen, so the effect is seen and not cut at the edge.

::component-example{name="scroll-reveal/repeat"}
::

## API

### Props

| Prop        | Type                                                                     | Default    | Description                                                                  |
| ----------- | ------------------------------------------------------------------------ | ---------- | ---------------------------------------------------------------------------- |
| `effect`    | `fade` `slide-up` `slide-down` `slide-left` `slide-right` `scale` `blur` | `slide-up` | How the content shows up.                                                    |
| `delay`     | `number`                                                                 | `0`        | The milliseconds to wait before the effect.                                  |
| `duration`  | `number`                                                                 | `800`      | The milliseconds of the effect.                                              |
| `stagger`   | `number`                                                                 | `0`        | Reveals each direct child in turn, with this many milliseconds between them. |
| `threshold` | `number`                                                                 | `0.15`     | The share of the content, from `0` to `1`, that must be in view.             |
| `once`      | `boolean`                                                                | `true`     | Reveals once. `false` hides the content again when it leaves the view.       |
| `as`        | `string` `Component`                                                     | `div`      | The element or component to render.                                          |

### Events

| Event    | Payload   | Description                                                                    |
| -------- | --------- | ------------------------------------------------------------------------------ |
| `reveal` | `boolean` | Emitted when the content is revealed, and when it hides again with `once` off. |

### Slots

| Slot      | Description              |
| --------- | ------------------------ |
| `default` | The content to reveal.   |

The list of values is exported as `SCROLL_REVEAL_EFFECTS`.

## Theming

Override the tokens on `:root` or on a single wrapper after the `noofpi-ui` import.

```css
:root {
  --n-scroll-reveal-distance: 5rem;
}
```

| Variable                     | Description                                                               |
| ---------------------------- | ------------------------------------------------------------------------- |
| `--n-scroll-reveal-distance` | How far the slide effects move. The default is `3.5rem`.                  |
| `--n-scroll-reveal-scale`    | The size the `scale` effect starts from. The default is `0.75`.           |
| `--n-scroll-reveal-blur`     | The blur the `blur` effect starts from. The default is `1rem`.            |
| `--n-scroll-reveal-ease`     | The easing of the effect. The default is `cubic-bezier(0.16, 1, 0.3, 1)`. |
| `--n-scroll-reveal-delay` `--n-scroll-reveal-duration` `--n-scroll-reveal-stagger` | Set from `delay`, `duration` and `stagger`. |

## CSS classes

Every part can be styled by its class with plain CSS after the `noofpi-ui` import. The component styles live in `@layer components`, so your unlayered CSS overrides them without `!important`.

- `.n-scroll-reveal`

The state is exposed as attributes, so you can style it without extra classes.

| Attribute      | Values                                                                           |
| -------------- | -------------------------------------------------------------------------------- |
| `data-effect`  | The `effect`.                                                                    |
| `data-ready`   | Present once the content can be revealed. It is hidden from then until it shows. |
| `data-visible` | Present while the content is revealed.                                           |
| `data-stagger` | Present when `stagger` is set.                                                   |

## Accessibility

The content is not hidden from assistive technology, and nothing is added to the DOM. With `prefers-reduced-motion` the content is shown at once, with no movement.
