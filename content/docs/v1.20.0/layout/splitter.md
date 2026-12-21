---
title: NSplitter
description: Two resizable panes, side by side or stacked.
---

# NSplitter

Two panes with a handle between them that the user drags to resize. Put the content in the `start` and `end` slots. `v-model:size` is the size of the first pane in percent.

::component-example{name="splitter/basic"}
::

## Orientation

`horizontal` (the default) puts the panes side by side, and `vertical` stacks them. A vertical splitter needs a height of its own, such as `class="h-96"`.

::component-example{name="splitter/vertical"}
::

## Limits

`min` and `max` limit the size of the first pane (default `10` and `90`), `defaultSize` is the size a double click on the handle returns to (default `50`), and `step` is the percent a key press moves the handle. `resizeEnd` is emitted with the size when a drag or a key press ends. `disabled` locks the handle.

## Keyboard and direction

The handle is focusable. The arrow keys along the splitter move it (`Shift` moves it five times as much), `Home` and `End` go to the limits, and a double click resets it. In a right-to-left layout the first pane is on the right and the keys follow it.

## Accessibility

The handle is a `role="separator"` with the current size, the limits and `handleLabel` as its name, so translate that label.

## API

### Props

| Prop          | Type                     | Default      | Description                                                     |
| ------------- | ------------------------ | ------------ | --------------------------------------------------------------- |
| `size`        | `number`                 | `50`         | The size of the first pane in percent, bound with `v-model:size`. |
| `orientation` | `horizontal` `vertical`  | `horizontal` | Side by side, or stacked.                                       |
| `defaultSize` | `number`                 | `50`         | The size a double click on the handle returns to.               |
| `min`         | `number`                 | `10`         | The smallest size of the first pane, in percent.                |
| `max`         | `number`                 | `90`         | The largest size of the first pane, in percent.                 |
| `step`        | `number`                 | `2`          | Percent a key press moves the handle.                           |
| `disabled`    | `boolean`                | `false`      | Locks the handle.                                               |
| `handleLabel` | `string`                 | `Resize`     | The accessible name of the handle.                              |

### Slots

| Slot    | Description                                                           |
| ------- | --------------------------------------------------------------------- |
| `start` | The first pane: the left one (the right one in right-to-left) or the top one. |
| `end`   | The second pane.                                                      |

### Events

| Event       | Payload  | Description                                                       |
| ----------- | -------- | ----------------------------------------------------------------- |
| `resizeEnd` | `number` | A drag or a key press ended, with the size of the first pane.     |

## Theming

Tokens are CSS variables. Override them after the `noofpi-ui` import.

```css
:root {
  --n-splitter-handle: 0.75rem;
}
```

| Variable               | Description                              |
| ---------------------- | ---------------------------------------- |
| `--n-splitter-handle`  | Thickness of the handle. Default `0.625rem`. |
| `--n-splitter-line`    | Color of the line in the handle.         |

## CSS classes

Every part can be styled by its class with plain CSS after the `noofpi-ui` import. The component styles live in `@layer components`, so your unlayered CSS overrides them without `!important`.

- `.n-splitter`
- `.n-splitter-pane`
- `.n-splitter-handle`
- `.n-splitter-grip`

| Attribute          | Values                           |
| ------------------ | -------------------------------- |
| `data-orientation` | `horizontal` `vertical`          |
| `data-dragging`    | Present while it is dragged.     |
| `data-disabled`    | Present when set.                |
| `data-pane`        | On a pane: `start` `end`         |
