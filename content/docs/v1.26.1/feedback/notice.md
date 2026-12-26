---
title: NNotice
description: A window in the center of the screen with an icon, a message and buttons.
---

# NNotice

Tells the user that something happened: a window in the center of the screen with an icon, a title, a message and buttons. It is built on [NDialog](/docs/feedback/dialog). Open it with `v-model:open`.

`Escape` and a click outside don't close it.

::component-example{name="notice/basic" height="240px"}
::

## Buttons

`actions` takes [NButton](/docs/components/button) props, plus `onClick`. Each button runs its `onClick` and closes the window. A button without a `color` uses the color of the notice.

The `actions` slot replaces those buttons. Call its `close()` to close the window.

::component-example{name="notice/slot" height="240px"}
::

## Closing by itself

`closing="auto"` closes the window after `delay` seconds, `5` by default, and emits `timeout`.

::component-example{name="notice/auto" height="240px"}
::

## Close button

`close` adds a close button in the top corner of the window, which emits `close`. It takes no height, so the content stays where it is without it. With the default `closing="manual"`, no buttons and no `close`, the window closes only through `v-model:open`.

`icon`, `iconSize` and `color` change the icon, its size and the accent color.

::component-example{name="notice/close" height="240px"}
::

## Accessibility

The panel is a `role="dialog"` named by the `title`, or by the `description` without one. `Tab` stays inside it, and focus returns to where it was when it closes.

## API

### Props

| Prop          | Type                                                               | Default                 | Description                                                                            |
| ------------- | ------------------------------------------------------------------ | ----------------------- | -------------------------------------------------------------------------------------- |
| `title`       | `string`                                                           | `-`                     | The heading.                                                                           |
| `description` | `string`                                                           | `-`                     | The message under the title.                                                           |
| `icon`        | `string` `Component`                                               | `i-lucide-circle-check` | The icon above the title.                                                              |
| `iconSize`    | `number` `string`                                                  | `1.75rem`               | The size of the icon, in pixels or as a CSS size. The box around it follows.           |
| `color`       | `primary` `secondary` `neutral` `success` `info` `warning` `error` | `success`               | The accent color of the icon and the buttons.                                          |
| `closing`     | `manual` `auto`                                                    | `manual`                | `auto` closes the window after `delay`.                                                |
| `delay`       | `number`                                                           | `5`                     | Seconds before `closing="auto"` closes the window.                                     |
| `close`       | `boolean`                                                          | `false`                 | Shows a close button.                                                                  |
| `actions`     | `EmptyStateAction[]`                                               | `[]`                    | NButton props, plus `onClick`.                                                         |
| `open`        | `boolean`                                                          | `false`                 | The open state, bound with `v-model:open`.                                             |

### Slots

| Slot      | Slot props  | Description                       |
| --------- | ----------- | --------------------------------- |
| `actions` | `{ close }` | Replaces the buttons of `actions`. |

### Events

| Event     | Payload | Description                                    |
| --------- | ------- | ---------------------------------------------- |
| `close`   | `-`     | Emitted when the close button is pressed.      |
| `timeout` | `-`     | Emitted when `closing="auto"` closed the window. |

## Theming

The window is an [NDialog](/docs/feedback/dialog#theming), so it is themed with the `--n-dialog-*` tokens.

## CSS classes

Every part can be styled by its class with plain CSS after the `noofpi-ui` import. The component styles live in `@layer components`, so your unlayered CSS overrides them without `!important`.

- `.n-notice`
- `.n-notice-media`
- `.n-notice-icon`
- `.n-notice-title`
- `.n-notice-description`
- `.n-notice-actions`

The state is exposed as an attribute, so you can style it without extra classes.

| Attribute | Values |
| --- | --- |
| `data-color` | `primary` `success` `secondary` `info` `warning` `error` `neutral` |

The window uses the [NDialog classes](/docs/feedback/dialog#css-classes).
