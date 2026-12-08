---
title: NScrollSteps
description: A pane that stays in view and changes while the steps scroll by.
---

# NScrollSteps

Scrollytelling: a pane stays in view while the steps scroll by next to it. The step that crosses the middle of the screen is the active one, and the pane shows it.

::component-example{name="scroll-steps/basic"}
::

## Steps and images

Each step has a `title` and a `description`. A step with an `image` shows it in the pane while it is active, and the images fade into each other. Give the image `alt` text. `v-model` is the index of the active step, from `0`.

## Slots and side

The `step` slot replaces the content of a step, and gets `step`, `index` and `active`. The `visual` slot replaces the pane, and gets the active `index` and `step`, so you can show anything: a chart, code, a number. `side` puts the pane at the `start` or at the `end` (the default) of the writing direction. On small screens the pane sticks on top, and the steps scroll under it.

::component-example{name="scroll-steps/slots"}
::

## Notes

`top` is the space in px between the top of the screen and the pane. The effect follows the scroll of the page. A panel of your own with `overflow: auto` is not tracked, and a parent with `overflow: hidden` stops the pane from sticking.

## API

### Props

| Prop        | Type                 | Default   | Description                                                 |
| ----------- | -------------------- | --------- | ----------------------------------------------------------- |
| `steps`     | `ScrollStepsItem[]`  | `[]`      | The steps.                                                  |
| `v-model`   | `number`             | `0`       | The index of the active step.                               |
| `side`      | `start` `end`        | `end`     | The side of the pane.                                       |
| `top`       | `number`             | `80`      | The space in px between the top of the screen and the pane. |
| `headingAs` | `string`             | `h3`      | The element of the step titles.                             |
| `as`        | `string` `Component` | `section` | The element or component to render.                         |

### Slots

| Slot     | Props                   | Description                                    |
| -------- | ----------------------- | ---------------------------------------------- |
| `step`   | `step` `index` `active` | Replaces the content of a step.                |
| `visual` | `index` `step`          | Replaces the pane. `step` is the active step.  |

### ScrollStepsItem

| Field         | Type     | Description                                           |
| ------------- | -------- | ----------------------------------------------------- |
| `title`       | `string` | The heading of the step.                              |
| `description` | `string` | The text of the step.                                 |
| `image`       | `string` | The image shown in the pane while the step is active. |
| `alt`         | `string` | The alt text of the image.                            |

The list of values is exported as `SCROLL_STEPS_SIDES`.

## Theming

Override the tokens on `:root` or on a single instance after the `noofpi-ui` import.

```css
.tour {
  --n-scroll-steps-inactive-opacity: 0.6;
}
```

| Variable                            | Description                                                          |
| ----------------------------------- | -------------------------------------------------------------------- |
| `--n-scroll-steps-step-h`           | The least height of a step. The default is 80% of the screen height. |
| `--n-scroll-steps-gap`              | The space between the steps and the pane. The default is `3rem`.     |
| `--n-scroll-steps-inactive-opacity` | The opacity of the steps that aren't active. The default is `0.35`.  |
| `--n-scroll-steps-title-fs` `--n-scroll-steps-desc-fs` | The font sizes of a step.                         |
| `--n-scroll-steps-top`              | The space above the pane. Set from `top`.                            |

## CSS classes

Every part can be styled by its class with plain CSS after the `noofpi-ui` import. The component styles live in `@layer components`, so your unlayered CSS overrides them without `!important`.

- `.n-scroll-steps`
- `.n-scroll-steps-list`
- `.n-scroll-steps-step`
- `.n-scroll-steps-title`
- `.n-scroll-steps-description`
- `.n-scroll-steps-pane`
- `.n-scroll-steps-image`

The state is exposed as attributes, so you can style it without extra classes.

| Attribute     | Values                                       |
| ------------- | -------------------------------------------- |
| `data-side`   | `start` `end`                                |
| `data-active` | Present on the active step and on its image. |
| `data-index`  | The index of a step.                         |

## Accessibility

Each step is an `article` with a heading, and all of them stay in the DOM in order, so the content can be read without scrolling. The images of the steps that aren't active have `aria-hidden="true"` and an empty alt text. With `prefers-reduced-motion` the steps and images change without a transition.
