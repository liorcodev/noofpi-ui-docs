---
title: NAuthForm
description: A login, signup or reset form from a list of fields.
---

# NAuthForm

A login, signup or reset form built from a list of `fields`. It uses `NForm`, `NFormField`, `NInput` and `NButton`, and validates with a Zod `schema`.

::component-example{name="auth-form/basic"}
::

## Validation

Pass a Zod `schema` (3 or 4) whose keys match the `name` of the fields. The form validates on submit and shows the first error of each field under it. `submit` carries the parsed data. Without a `schema`, or a `form`, it carries the plain values.

The payload is typed from the `schema`, so a handler declared as `(data: z.infer<typeof schema>) => ...` can be passed straight to `@submit="login"`. Without a `schema`, or with a `form`, the payload is `unknown`.

Field options such as `description`, `help`, `required` and `placeholder` are passed to the `NFormField` and the input.

::component-example{name="auth-form/signup"}
::

## Icons and revealing a password

A field takes an `icon` before the text and a `trailingIcon` after it. `revealable` on a `password` field adds an eye button that shows or hides the text. The eye button takes the place of the `trailingIcon`.

::component-example{name="auth-form/icons"}
::

## Submit button icon and variant

`submitIcon` adds an icon before the label of the submit button. `submitVariant` sets its variant, for example `submit-variant="soft"`. Without it, the button has the `button.variant` of [NConfigProvider](/docs/config-provider), or `solid`.

::component-example{name="auth-form/submit-icon"}
::

## Providers

`providers` adds outline buttons above the fields, for example social sign in. `separator` sets the text between them and the fields, and defaults to `or`.

::component-example{name="auth-form/providers"}
::

## Loading and errors

`loading` shows a spinner on the submit button and prevents resubmitting, for a request handled outside the form. `error` shows a failure above the submit button by default.

::component-example{name="auth-form/loading-error"}
::

## Keeping the button still

A validation error or a failure adds a line, which moves the submit button down. Two props prevent it.

`fieldErrors` is passed to the fields: `float` puts an error in the gap under its field, and `reserve` always keeps a line for it. See [NForm](/docs/forms/form).

`alertPlacement` sets where `error` goes:

| Value     | Description                                                                                            |
| --------- | ------------------------------------------------------------------------------------------------------ |
| `push`    | The default. Above the submit button, which moves down.                                                |
| `reserve` | Above the submit button, with its space always kept. A failure on two lines still moves the button.    |
| `below`   | Under the submit button and above the `footer`. Screen readers still read it before the button.        |

Submit the form below with a valid email and a password of 8 characters or more to see the failure.

::component-example{name="auth-form/field-errors"}
::

## Clearing the form

Toggle `clear` (`true` to `false`, or back) to empty the inputs and clear the validation errors, for example after a failed sign in. With a `form` it calls the `reset()` of that form. Submit the form below: the request fails, and the form is emptied.

::component-example{name="auth-form/clear"}
::

## Submitting before the script runs

The form has `method="post"`, so a password is never put in the URL when the form is submitted before the page's script runs. See [NForm](/docs/forms/form).

## Slots usage

The `header` slot replaces `title`, `description` and `icon`. The `footer` slot adds content below the submit button, such as a link to another page.

::component-example{name="auth-form/slots"}
::

## Inner classes

`ui` adds classes to the `title`, the `description`, the `alert` (the error of the form) and the `submit` button.

::component-example{name="auth-form/ui"}
::

## Sizes

`size` is `sm`, `md`, `md-lg` or `lg`, and `md` is the default. It sets the width of the form, the heading and the text through `--n-auth-w`, `--n-auth-icon-fs`, `--n-auth-title-fs` and `--n-auth-fs`, each with `-sm` and `-lg` variants. It is also passed to the fields, the checkbox and the buttons of the form. Without a `size` the form follows the [global default size](/docs/config-provider).

## API

### Props

| Prop             | Type                                  | Default    | Description                                                                          |
| ---------------- | ------------------------------------- | ---------- | ------------------------------------------------------------------------------------ |
| `fields`         | `AuthField[]`                         | -          | The inputs, in order. Required.                                                      |
| `size`           | `sm` `md` `md-lg` `lg`                        | `md`       | The size of the form and its fields. Follows the global default size.                |
| `title`          | `string`                              | `-`        | The heading of the form.                                                             |
| `description`    | `string`                              | `-`        | Text under the title.                                                                |
| `icon`           | `string` `Component`                  | `-`        | An icon above the title: an Iconify class, another class, or a component.            |
| `providers`      | `AuthProvider[]`                      | `[]`       | Outline buttons shown above the fields.                                              |
| `separator`      | `string`                              | `or`       | The text between the providers and the fields.                                       |
| `submitLabel`    | `string`                              | `Continue` | The label of the submit button.                                                      |
| `submitIcon`     | `string` `Component`                  | `-`        | An icon before the label of the submit button.                                       |
| `submitVariant`  | `solid` `outline` `soft` `subtle` `ghost` `link` | `-` | The variant of the submit button. Without it, the `button.variant` of `NConfigProvider`, or `solid`. |
| `ui`             | `AuthFormUi`                          | `-`        | Extra classes for the `title`, the `description`, the `alert` and the `submit` button. |
| `loading`        | `boolean`                             | `false`    | Shows a spinner on the submit button and prevents resubmitting.                      |
| `error`          | `string`                              | `-`        | A failure shown above the submit button by default.                                  |
| `fieldErrors`    | `push` `float` `reserve`              | `push`     | How the errors of the fields take room.                                              |
| `alertPlacement` | `push` `reserve` `below`              | `push`     | Where `error` goes.                                                                  |
| `clear`          | `boolean`                             | `false`    | Toggle it to empty the inputs and clear the errors. With `form` it calls its `reset()`. |
| `schema`         | `FormSchema`                          | `-`        | A Zod schema validated against the values on submit. Ignored with `form`.            |
| `form`           | `NoofpiFormLike`                      | `-`        | The result of noofpi's `useDoofpiForm()`, whose `values` hold the inputs' state.     |
| `showPasswordLabel` | `string`                           | `Show password` | The accessible name of the eye button of a `revealable` field while the text is hidden. |
| `hidePasswordLabel` | `string`                           | `Hide password` | The accessible name of the eye button while the text is shown.                  |

With `form`, give its `initial` a key for every field `name`, and its `failure` is shown next to `error`. See [NForm](/docs/forms/form).

### Slots

| Slot     | Description                                                       |
| -------- | ----------------------------------------------------------------- |
| `header` | Replaces the title, description and icon.                         |
| `footer` | Content below the submit button, such as a link to another page.  |

### Events

| Event    | Payload      | Description                                                                                  |
| -------- | ------------ | -------------------------------------------------------------------------------------------- |
| `submit` | `T` `unknown` | The parsed data with a `schema` (typed as its output), what `onSubmit` returned with a `form`, or the plain values. |
| `error`  | `FormErrors` | Validation failed: the messages of each field by name.                                       |

### AuthField

| Field          | Type                                                        | Default | Description                                                            |
| -------------- | ----------------------------------------------------------- | ------- | ---------------------------------------------------------------------- |
| `name`         | `string`                                                    | -       | The key in the values and the path in the schema.                      |
| `type`         | `text` `email` `password` `tel` `url` `checkbox`            | `text`  | The input type. A `checkbox` renders a checkbox with the `label`.      |
| `label`        | `string`                                                    | `-`     | The label of the field.                                                |
| `placeholder`  | `string`                                                    | `-`     | The placeholder of the input.                                          |
| `autocomplete` | `string`                                                    | `-`     | The `autocomplete` attribute of the input.                             |
| `description`  | `string`                                                    | `-`     | Text between the label and the input.                                  |
| `help`         | `string`                                                    | `-`     | Text under the input while there is no error.                          |
| `required`     | `boolean`                                                   | `false` | Marks the field as required.                                           |
| `icon`         | `string` `Component`                                        | `-`     | The icon before the text of the input.                                 |
| `trailingIcon` | `string` `Component`                                        | `-`     | The icon after the text of the input. Ignored for a `revealable` field. |
| `revealable`   | `boolean`                                                   | `false` | Adds an eye button that shows or hides the text of a `password` field. |

### AuthProvider

| Field      | Type                 | Default | Description                                      |
| ---------- | -------------------- | ------- | ------------------------------------------------ |
| `label`    | `string`             | -       | The text of the button.                          |
| `icon`     | `string` `Component` | `-`     | The icon of the button.                          |
| `onClick`  | `() => void`         | `-`     | Called when the button is clicked.               |
| `disabled` | `boolean`            | `false` | Disables the button.                             |

## Accessibility

The eye button of a `revealable` field is named "Show password" or "Hide password" and exposes `aria-pressed`. `showPasswordLabel` and `hidePasswordLabel` replace those names, for example to translate them.

## Styling

`NAuthForm` has no CSS variables. Style it with the `n-auth`, `n-auth-header`, `n-auth-title`, `n-auth-providers`, `n-auth-separator`, `n-auth-alert` and `n-auth-footer` classes, or put utilities on the element, for example `class="max-w-md"`. The form is `24rem` wide at most.

## CSS classes

Every part can be styled by its class with plain CSS after the `noofpi-ui` import. The component styles live in `@layer components`, so your unlayered CSS overrides them without `!important`.

- `.n-auth`
- `.n-auth-header`
- `.n-auth-icon`
- `.n-auth-title`
- `.n-auth-description`
- `.n-auth-providers`
- `.n-auth-separator`
- `.n-auth-reveal`
- `.n-auth-alert`
- `.n-auth-alert-space`
- `.n-auth-footer`

The state is exposed as attributes, so you can style it without extra classes.

| Attribute | Values |
| --- | --- |
| `data-alert` | `reserve` `below` |
