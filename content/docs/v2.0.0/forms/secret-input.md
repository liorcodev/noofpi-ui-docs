---
title: NSecretInput
description: An input for a secret, with a reveal button and a copy button.
---

# NSecretInput

An [NInput](/docs/forms/input) for a secret such as an API key or a token. It shows dots, a button reveals the secret and a button copies it. `v-model` is the secret.

::component-example{name="secret-input/basic"}
::

## Options

`revealable` and `copyable` are both `true` and turn the buttons off. The copy button only shows when there is a secret. It takes `size` and `invalid` like `NInput`, and every native attribute such as `readonly` and `placeholder`. Inside an `NFormField` it gets the `id`, `aria-invalid` and `aria-describedby`.

::component-example{name="secret-input/options"}
::

## Controlling the reveal

`v-model:revealed` is whether the secret is shown as text. Bind it to show or hide the secret from outside.

::component-example{name="secret-input/revealed"}
::

## API

Native attributes and `class` go to the input and its wrapper, as on `NInput`. The input has `autocomplete="off"` by default.

### Props

| Prop          | Type                           | Default  | Description                                           |
| ------------- | ------------------------------ | -------- | ----------------------------------------------------- |
| `modelValue`  | `string` `number` `null`       | `-`      | The secret, bound with `v-model`.                     |
| `revealed`    | `boolean`                      | `false`  | Whether the secret is shown, bound with `v-model:revealed`. |
| `size`        | `sm` `md` `md-lg` `lg`                 | `md`     | The size of the input. Follows the global default size. |
| `invalid`     | `boolean`                      | `false`  | Marks the input invalid without an `NFormField`.      |
| `revealable`  | `boolean`                      | `true`   | Shows the button that reveals and hides the secret.   |
| `copyable`    | `boolean`                      | `true`   | Shows the button that copies the secret.              |
| `revealLabel` | `string`                       | `Show`   | The accessible name of the reveal button.             |
| `hideLabel`   | `string`                       | `Hide`   | The accessible name of the reveal button while the secret is shown. |
| `copyLabel`   | `string`                       | `Copy`   | The accessible name of the copy button.               |
| `copiedLabel` | `string`                       | `Copied` | The accessible name of the copy button right after copying. |

### Events

| Event               | Payload                  | Description                              |
| ------------------- | ------------------------ | ---------------------------------------- |
| `update:modelValue` | `string` `number` `null` | The new secret. Used by `v-model`.       |
| `update:revealed`   | `boolean`                | The secret was shown or hidden.          |

## CSS classes

Besides the classes of [NInput](/docs/forms/input), the buttons sit in `.n-secret-input-actions`.

- `.n-secret-input`
- `.n-secret-input-actions`
