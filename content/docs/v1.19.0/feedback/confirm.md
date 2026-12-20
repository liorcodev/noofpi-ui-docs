---
title: NConfirm
description: Asks for confirmation before an action.
---

# NConfirm

Asks "are you sure?" before an action. Its default slot is the trigger, such as a button; clicking it opens a dialog with a cancel button and a confirm button. It is built on [NDialog](/docs/feedback/dialog).

::component-example{name="confirm/basic" height="240px"}
::

## Confirm button

`confirmLabel` and `cancelLabel` name the two buttons, and `color` sets the color of the confirm button. Use `color="error"` for a destructive action. Cancel has the initial focus, so pressing `Enter` right after the dialog opens doesn't confirm.

## Async actions

`confirm` is emitted when the confirm button is pressed, and the dialog closes. For an action that takes a while, set `closeOnConfirm` to `false`, show the progress with `loading`, and close the dialog yourself with `v-model:open` when it is done. While `loading`, the confirm button shows a spinner, cancel is disabled and the dialog can't be dismissed.

::component-example{name="confirm/loading" height="240px"}
::

## Open state

Bind the open state with `v-model:open`, for example to open it from code. `disabled` prevents the trigger from opening it, and `to` works as it does on [NDialog](/docs/feedback/dialog#api).

## Accessibility

It is an [NDialog](/docs/feedback/dialog#accessibility): the panel is a `role="dialog"` named by the `title` and described by the `description`, `Tab` stays inside it, and focus returns to the trigger when it closes. Give an icon-only trigger an `aria-label`.

## API

### Props

| Prop             | Type                                                               | Default   | Description                                                                 |
| ---------------- | ------------------------------------------------------------------ | --------- | --------------------------------------------------------------------------- |
| `title`          | `string`                                                           | `-`       | The heading, also the accessible name.                                      |
| `description`    | `string`                                                           | `-`       | Text under the title.                                                       |
| `confirmLabel`   | `string`                                                           | `Confirm` | The text of the confirm button.                                             |
| `cancelLabel`    | `string`                                                           | `Cancel`  | The text of the cancel button.                                              |
| `color`          | `primary` `secondary` `neutral` `success` `info` `warning` `error` | `primary` | The color of the confirm button.                                            |
| `loading`        | `boolean`                                                          | `false`   | Shows a spinner on confirm, disables cancel and stops the dialog from being dismissed. |
| `disabled`       | `boolean`                                                          | `false`   | Prevents the trigger from opening the dialog.                               |
| `closeOnConfirm` | `boolean`                                                          | `true`    | Closes the dialog when confirm is pressed.                                  |
| `to`             | `string` `HTMLElement` `false`                                     | `body`    | Where the dialog is rendered. `false` renders it in place.                  |
| `open`           | `boolean`                                                          | `false`   | The open state, bound with `v-model:open`.                                  |

### Slots

| Slot      | Description                                               |
| --------- | --------------------------------------------------------- |
| `default` | The trigger that opens the dialog when it is clicked.     |

### Events

| Event     | Payload | Description                                |
| --------- | ------- | ------------------------------------------ |
| `confirm` | `-`     | Emitted when the confirm button is pressed. |

## Theming

The dialog is an [NDialog](/docs/feedback/dialog#theming), so it is themed with the `--n-dialog-*` tokens.

## CSS classes

Every part can be styled by its class with plain CSS after the `noofpi-ui` import. The component styles live in `@layer components`, so your unlayered CSS overrides them without `!important`.

- `.n-confirm`

The dialog uses the [NDialog classes](/docs/feedback/dialog#css-classes).
