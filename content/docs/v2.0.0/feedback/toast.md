---
title: useToast and NToaster
description: Toast notifications from anywhere in the app.
---

# useToast and NToaster

Mount `NToaster` once, for example in `app.vue`, then call `toast.add` from anywhere. `toast` and
`useToast()` are the same object, and neither is auto-imported by `noofpi-ui/vite`, so import them
from `noofpi-ui`.

::component-example{name="toast/basic"}
::

The examples on this page each include an `NToaster` to be self-contained. The docs show one toaster
at a time, so toasts never appear twice.

## Colors and icons

`color` sets the accent. `success`, `info`, `warning` and `error` come with a matching icon, which
`icon` replaces. `error` and `warning` toasts have `role="alert"`, the others `role="status"`.

::component-example{name="toast/colors"}
::

## Variants

`variant` sets the look, in any color. `accent` (default) has a tint, a border and a thick side bar, `outline` a colored border and text on a plain background, `soft` a tinted background, `subtle` a tinted background with a border and `solid` a full color background. Set it on `NToaster` for every toast, or on one toast with `toast.add({ title: "Saved", variant: "solid" })`, which wins.

::component-example{name="toast/variants"}
::

## Shortcuts

`toast.success()`, `toast.error()`, `toast.warning()` and `toast.info()` show a toast of that color. They take the title, an optional description and optional [toast options](#toast-options). The description is a string or a caught `Error`, so `toast.error("Upload failed", error)` shows the message of the error. Options such as `duration` or `actions` go in the third argument, and a `description` there is used when the second argument has no message.

::component-example{name="toast/shortcuts"}
::

## Actions

`actions` adds buttons under the text. Each one takes any `NButton` prop plus an `onClick` handler.

::component-example{name="toast/actions"}
::

## Updating a toast

`toast.add` returns the toast with its `id`. Pass it to `toast.update` to change the toast, and its
timer starts over. Use `duration: 0` to keep a toast until it is closed.

::component-example{name="toast/update"}
::

## Position

`NToaster` places toasts at one of six positions.

::component-example{name="toast/position"}
::

## Behavior

A toast pauses its timer while it is hovered or focused. Reusing the `id` of a visible toast updates
it instead of adding another. A closing toast fades out where it is, and the other toasts slide to
their new place. The state is shared across the app and lives in memory. `add` does
nothing on the server, so a toast added during SSR is not rendered and does not leak into other
requests. To show one when a fetch fails during SSR, call `add` again on the client, for example
in an event handler or after hydration.

In templates, import `toast` instead of writing `const toast = useToast()`. vue-tsc 3.3 wrongly
types a local non-ref binding read through a property (`toast.add`) as `.value`, which fails
`bun run typecheck` with `Property 'value' does not exist`. Imported bindings are not affected.

## Sizes

A toast takes `size` (`sm`, `md`, `md-lg` or `lg`, default `md`) like any other option, for example `toast.add({ title: "Saved", size: "sm" })`. It sets the padding, the text size and the line height through `--n-toast-p`, `--n-toast-fs` and `--n-toast-lh`, each with `-sm` and `-lg` variants. Without a `size` the toasts follow the [global default size](/docs/config-provider).

## API

### toast

| Member                | Description                                                                      |
| --------------------- | -------------------------------------------------------------------------------- |
| `toasts`              | A readonly list of the current toasts.                                           |
| `add(options)`        | Shows a toast and returns it with its `id`. An existing `id` updates that toast. |
| `update(id, options)` | Merges new options into a toast, and its timer starts over.                      |
| `remove(id)`          | Closes one toast.                                                                |
| `clear()`             | Closes all toasts.                                                               |
| `success(title, detail?, options?)` `error(…)` `warning(…)` `info(…)` | Shows a toast of that color and returns it. `detail` is the description: a string, or anything with a `message`, such as a caught `Error`. |

### Toast options

| Option        | Type                                                               | Default      | Description                                                                    |
| ------------- | ------------------------------------------------------------------ | ------------ | ------------------------------------------------------------------------------ |
| `id`          | `string` `number`                                                  | generated    | Identifies the toast. Reusing the id of a visible toast updates it.            |
| `title`       | `string`                                                           | -            | The heading of the toast.                                                      |
| `description` | `string`                                                           | -            | The text under the title.                                                      |
| `icon`        | `string` `Component`                                               | by `color`   | The leading icon. `success`, `info`, `warning` and `error` have a default.     |
| `color`       | `primary` `secondary` `neutral` `success` `info` `warning` `error` | `primary`    | The accent color.                                                              |
| `variant`     | `accent` `outline` `soft` `subtle` `solid`                         | toaster's    | The look of the toast.                                                         |
| `close`       | `boolean`                                                          | `true`       | Shows a close button.                                                          |
| `closeIcon`   | `string` `Component`                                               | `i-lucide-x` | Replaces the icon of the close button.                                         |
| `closeLabel`  | `string`                                                           | `Close`      | The accessible name of the close button.                                       |
| `actions`     | `ToastAction[]`                                                    | -            | Buttons under the text.                                                        |
| `duration`    | `number`                                                           | `5000`       | Milliseconds before the toast closes. `0` keeps it until it is closed.         |
| `onClose`     | `() => void`                                                       | -            | Called once the toast is removed, by the user, its timer, `remove` or `clear`. |

### ToastAction

Any `NButton` prop, such as `label`, `icon` or `variant`, plus:

| Field     | Type                          | Default | Description                        |
| --------- | ----------------------------- | ------- | ---------------------------------- |
| `onClick` | `(event: MouseEvent) => void` | -       | Called when the button is clicked. |

### NToaster props

| Prop       | Type                                                                             | Default        | Description                                                                 |
| ---------- | -------------------------------------------------------------------------------- | -------------- | --------------------------------------------------------------------------- |
| `position` | `top-left` `top-center` `top-right` `bottom-left` `bottom-center` `bottom-right` | `bottom-right` | Where the toasts are placed.                                                |
| `duration` | `number`                                                                         | `5000`         | The default duration in milliseconds of toasts that don't set their own.    |
| `max`      | `number`                                                                         | `5`            | How many toasts show at once, the rest wait their turn. `0` means no limit. |
| `variant`  | `accent` `outline` `soft` `subtle` `solid`                                       | `accent`       | The default look of toasts that don't set their own.                        |

## Theming

Override the tokens after the `noofpi-ui` import.

```css
:root {
  --n-toast-w: 28rem;
}
```

| Variable           | Description                                                                    |
| ------------------ | ------------------------------------------------------------------------------ |
| `--n-toast-w`      | Width of a toast. Default `24rem`.                                             |
| `--n-toast-gap`    | Gap between toasts. Default `0.5rem`.                                          |
| `--n-toast-inset`  | Distance from the edge of the viewport. Default `1rem`.                        |
| `--n-toast-z`      | `z-index` of the toaster. Default `100`.                                       |
| `--n-toast-bg`     | Background. Default `#fff`, dark `--ui-neutral-900`.                           |
| `--n-toast-border` | Border color. Default `--ui-neutral-200`, dark `--ui-neutral-800`.             |
| `--n-toast-fg`     | Text color. Default `--ui-neutral-900`, dark `--ui-neutral-100`.               |
| `--n-toast-muted`  | Color of the description. Default `--ui-neutral-500`, dark `--ui-neutral-400`. |
| `--n-toast-shadow` | Shadow.                                                                        |

## CSS classes

Besides the variables, every part can be styled by its class with plain CSS after the `noofpi-ui` import. The component styles live in `@layer components`, so your unlayered CSS overrides them without `!important`.

- `.n-toast`
- `.n-toaster`
- `.n-toast-icon`
- `.n-toast-body`
- `.n-toast-title`
- `.n-toast-description`
- `.n-toast-actions`
- `.n-toast-close`
- `.n-toaster-list`
- `.n-toaster-enter-active`
- `.n-toaster-leave-active`
- `.n-toaster-move`
- `.n-toaster-enter-from`
- `.n-toaster-leave-to`

The state is exposed as attributes, so you can style it without extra classes.

| Attribute | Values |
| --- | --- |
| `data-size` | `sm` `lg` |
| `data-variant` | `accent` `outline` `soft` `subtle` `solid` |
| `data-color` | `neutral` `success` `secondary` `info` `warning` `error` |
