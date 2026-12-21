---
title: NTour
description: A guided walkthrough that highlights parts of the page, step by step.
---

# NTour

A guided walkthrough. Each step highlights an element of the page and shows a card next to it, with Back, Next and Skip buttons. `steps` are `{ target, title, content, placement }`, and `v-model:open` starts it.

::component-example{name="tour/basic" height="260px"}
::

## Steps

`target` is a CSS selector, an element, or a function that returns one. A step without a target, or whose target isn't found, is centered on the page. `placement` is the side of the target the card goes on (`top`, `right`, `bottom` or `left`, default `bottom`), and it flips when there is no room. The page scrolls the target into view, and the card follows it when the window is resized or scrolled.

## State and events

`v-model:open` opens and closes the tour, and `v-model:step` is the index of the current step. `finish` is emitted when the button of the last step is pressed, and `skip` when the tour is closed before its end: Skip, `Escape`, or a click on the dimmed area with `closeOnOverlay`. Both reset the step to `0`.

## Appearance

`padding` is the space around the highlighted element in px (default `8`). `overlay` dims the page around it, and without it the page stays usable around the card. `to` is where the tour is rendered (default `body`, `false` renders in place).

## Custom content

The `title` and `content` slots replace those of a step and get `{ step, index, total }`. The labels of the buttons are the `nextLabel`, `prevLabel`, `doneLabel` and `skipLabel` props.

## Accessibility

The card is a modal `role="dialog"` named by the step title and described by its content. Focus moves into it and `Tab` stays inside, `Escape` skips, the left and right arrow keys go to the previous and next step (reversed in right-to-left), and focus returns to where it was when the tour closes. The animations stop with `prefers-reduced-motion`.

## API

### Props

| Prop             | Type                           | Default | Description                                                            |
| ---------------- | ------------------------------ | ------- | ---------------------------------------------------------------------- |
| `steps`          | `TourStep[]`                   | -       | The steps. Required.                                                   |
| `open`           | `boolean`                      | `false` | Whether the tour is shown, bound with `v-model:open`.                  |
| `step`           | `number`                       | `0`     | The index of the current step, bound with `v-model:step`.              |
| `padding`        | `number`                       | `8`     | Space around the highlighted element, in px.                           |
| `overlay`        | `boolean`                      | `true`  | Dims the page around the highlighted element.                          |
| `closeOnOverlay` | `boolean`                      | `false` | Skips the tour when the dimmed area is clicked.                        |
| `to`             | `string` `HTMLElement` `false` | `body`  | Where the tour is rendered. `false` renders it in place.               |
| `nextLabel`      | `string`                       | `Next`  | The text of the next button.                                           |
| `prevLabel`      | `string`                       | `Back`  | The text of the back button.                                           |
| `doneLabel`      | `string`                       | `Done`  | The text of the button of the last step.                               |
| `skipLabel`      | `string`                       | `Skip`  | The text of the skip button.                                           |

### TourStep

| Field       | Type                                                | Description                                                              |
| ----------- | --------------------------------------------------- | ------------------------------------------------------------------------ |
| `target`    | `string` `HTMLElement` `() => HTMLElement \| null`  | The element to highlight. Without it the step is centered.               |
| `title`     | `string`                                            | The heading of the step.                                                 |
| `content`   | `string`                                            | The text of the step.                                                    |
| `placement` | `top` `right` `bottom` `left`                       | The side of the target the card goes on. Default `bottom`.               |

### Slots

| Slot      | Props                    | Description                       |
| --------- | ------------------------ | --------------------------------- |
| `title`   | `{ step, index, total }` | Replaces the title of a step.     |
| `content` | `{ step, index, total }` | Replaces the content of a step.   |

### Events

| Event    | Payload | Description                                                              |
| -------- | ------- | ------------------------------------------------------------------------ |
| `finish` | `-`     | The button of the last step was pressed.                                 |
| `skip`   | `-`     | The tour was closed before its end.                                      |

## Theming

Tokens are CSS variables. Override them after the `noofpi-ui` import.

```css
:root {
  --n-tour-dim: rgb(0 0 0 / 0.7);
}
```

| Variable                                                   | Description                                      |
| ---------------------------------------------------------- | ------------------------------------------------ |
| `--n-tour-z`                                               | The `z-index`. Default `70`.                     |
| `--n-tour-dim`                                             | The color of the dimmed area.                    |
| `--n-tour-w`                                               | The width of the card. Default `22rem`.          |
| `--n-tour-bg` `--n-tour-fg` `--n-tour-muted` `--n-tour-border` | The colors of the card.                      |
| `--n-tour-ring`                                            | The color of the ring around the target.         |
| `--n-tour-shadow`                                          | The shadow of the card.                          |

## CSS classes

Every part can be styled by its class with plain CSS after the `noofpi-ui` import. The component styles live in `@layer components`, so your unlayered CSS overrides them without `!important`.

- `.n-tour`
- `.n-tour-backdrop`
- `.n-tour-spot`
- `.n-tour-card`
- `.n-tour-title`
- `.n-tour-content`
- `.n-tour-footer`
- `.n-tour-progress`
- `.n-tour-actions`

| Attribute        | Values                                              |
| ---------------- | --------------------------------------------------- |
| `data-overlay`   | On `.n-tour`: present when `overlay` is set.        |
| `data-placement` | On the card: the side it is on, when there is a target. |
