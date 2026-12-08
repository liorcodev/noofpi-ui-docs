---
title: NScrollBackground
description: A background that stays in place while the content scrolls over it.
---

# NScrollBackground

A section with a background, an image or anything else, that stays in place while the content scrolls over it. The background appears as the section comes in and goes as it leaves.

::component-example{name="scroll-background/basic"}
::

## Effects

`effect` is what the background does as you scroll: `fade` (the default) shows it as the section comes in and hides it as it leaves, `zoom` also settles it from a close-up, `parallax` drifts it slower than the content by `distance` px, and `none` keeps it still. `blur` softens the image in px, and `overlay` is the darkness, from `0` to `1`, laid over it so the content stays readable.

::component-example{name="scroll-background/effects"}
::

## Background slot

The `background` slot replaces `src`, so any element can be the background: a gradient, a video, a canvas.

::component-example{name="scroll-background/slot"}
::

## Notes

The section is as tall as its content, and at least as tall as the screen. The effect follows the scroll of the page. A panel of your own with `overflow: auto` is not tracked.

## API

### Props

| Prop       | Type                            | Default | Description                                                                   |
| ---------- | ------------------------------- | ------- | ----------------------------------------------------------------------------- |
| `src`      | `string`                        | `-`     | The URL of the background image. Use the `background` slot for anything else. |
| `effect`   | `fade` `zoom` `parallax` `none` | `fade`  | What the background does as you scroll.                                       |
| `overlay`  | `number`                        | `0.4`   | The darkness laid over the background, from `0` to `1`.                       |
| `blur`     | `number`                        | `0`     | The blur of the background, in px.                                            |
| `distance` | `number`                        | `80`    | How far the `parallax` background drifts over the section, in px.             |
| `as`       | `string` `Component`            | `div`   | The element or component to render.                                           |

### Slots

| Slot         | Description                                              |
| ------------ | -------------------------------------------------------- |
| `default`    | The content that scrolls over the background.            |
| `background` | Replaces the image: any element that fills the section.  |

The list of values is exported as `SCROLL_BACKGROUND_EFFECTS`.

## Theming

Override the tokens on `:root` or on a single section after the `noofpi-ui` import.

```css
.hero {
  --n-scroll-bg-min-height: 80svh;
}
```

| Variable                   | Description                                                                        |
| -------------------------- | ---------------------------------------------------------------------------------- |
| `--n-scroll-bg-min-height` | The least height of the section. The default is `100svh`.                          |
| `--n-scroll-bg-zoom`       | How much the `zoom` effect enlarges the image at the start. The default is `0.25`. |
| `--n-scroll-bg-overlay` `--n-scroll-bg-blur` `--n-scroll-bg-distance` | Set from `overlay`, `blur` and `distance`. |

## CSS classes

Every part can be styled by its class with plain CSS after the `noofpi-ui` import. The component styles live in `@layer components`, so your unlayered CSS overrides them without `!important`.

- `.n-scroll-bg`
- `.n-scroll-bg-layer`
- `.n-scroll-bg-media`
- `.n-scroll-bg-overlay`
- `.n-scroll-bg-content`

The state is exposed as an attribute, so you can style it without extra classes.

| Attribute     | Values                          |
| ------------- | ------------------------------- |
| `data-effect` | `fade` `zoom` `parallax` `none` |

## Accessibility

The layer with the background is decorative and has `aria-hidden="true"`. Keep enough contrast between the content and the background, and raise `overlay` if you need to. With `prefers-reduced-motion` the background doesn't fade, zoom or drift.
