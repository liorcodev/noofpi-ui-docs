---
title: NFormField and NInput
description: A field wrapper with label and error, and a styled input.
---

# NFormField and NInput

`NInput` is a styled `<input>` and `NFormField` wraps any control with its label, description, hint, help and error.

::component-example{name="input/basic"}
::

`v-model` is a `string` or `number`, or `null` for a value that comes from a nullable column (shown as an empty field). Any native attribute (`placeholder`, `autocomplete`, `name`, ...) goes to the `<input>`, while `class` and `style` apply to the wrapper around it.

## Icons

`icon` and `trailingIcon` add an icon before or after the text. They accept an Iconify class, any other class, or a Vue component. See [Icons](/docs/icons).

::component-example{name="input/icons"}
::

## Prepend and append

`prepend` and `append` put a shaded block before or after the input that shares its border and focus ring, for example `https://` or `.com`.

::component-example{name="input/addons"}
::

## Slots

The `leading` and `trailing` slots replace the icons with any content, such as a show-password or clear button. The `prepend` and `append` slots do the same for the addons.

A slot can be rendered conditionally, for example `<template v-if="verified" #trailing>`. The input adds or removes the block as the condition changes.

::component-example{name="input/slots"}
::

## Sizes

`size` is `sm`, `md`, `md-lg` or `lg`, and `md` is the default. It sets the height, horizontal padding and font size of the input.

```vue
<NInput size="sm" />
<NInput size="lg" />
```

`md` uses the `--n-input-*` tokens and the other sizes use their `-sm` and `-lg` variants, listed under [Theming](#theming). `md-lg` only changes the height, to `--n-input-h-md-lg` (`2.5rem`). Without a `size` the input follows the [global default size](/docs/config-provider).

## States

`invalid` marks the input without an `NFormField`. `disabled` is a native attribute.

::component-example{name="input/states"}
::

## Form field

`NFormField` binds its `label` to the control and gives `NInput` the `id`, `aria-invalid` and `aria-describedby` automatically. `required` adds a `*` to the label, `description` sits under it, `hint` beside it, and `help` under the control while there is no error.

::component-example{name="input/form-field"}
::

## Validation errors

Give the field its `name`, the path in the schema (`email`, `user.email`, `tags.0`), and it shows that field's first error from the surrounding [NForm](/docs/forms/form).

::component-example{name="input/validation"}
::

`fieldErrors` keeps the error from moving the content below the field: `float` puts it in the gap under the field, and `reserve` always keeps a line for it. With `float`, the error takes the place of the `help`. Set it on one field, or on the whole form as shown in [NForm](/docs/forms/form).

## Custom error

`error` replaces the form's message with a string, or marks the field invalid without a message when `true`.

::component-example{name="input/error"}
::

## Other controls

The default slot of `NFormField` receives `{ id, invalid, error, describedBy }`, so any control can be wired to the label and the error.

::component-example{name="input/custom-control"}
::

## API

### NInput props

| Prop           | Type                 | Default  | Description                                                              |
| -------------- | -------------------- | -------- | ------------------------------------------------------------------------ |
| `modelValue`   | `string` `number` `null` | `-`  | The value, bound with `v-model`. `null` shows an empty field.            |
| `type`         | `string`             | `text`   | The native input type.                                                   |
| `size`         | `sm` `md` `md-lg` `lg`       | `md`     | The size of the input. Follows the global default size.                  |
| `invalid`      | `boolean`            | `false`  | Marks the input invalid without an `NFormField`.                         |
| `icon`         | `string` `Component` | `-`      | Icon before the text: an Iconify class, another class, or a component.   |
| `trailingIcon` | `string` `Component` | `-`      | Icon after the text, same values as `icon`.                              |
| `prepend`      | `string`             | `-`      | Text in a shaded block before the input.                                 |
| `append`       | `string`             | `-`      | Text in a shaded block after the input.                                  |

### NInput slots

| Slot       | Description                                   |
| ---------- | --------------------------------------------- |
| `leading`  | Replaces the leading icon.                    |
| `trailing` | Replaces the trailing icon.                   |
| `prepend`  | Replaces the `prepend` text.                  |
| `append`   | Replaces the `append` text.                   |

### NFormField props

| Prop          | Type                     | Default | Description                                                                         |
| ------------- | ------------------------ | ------- | ----------------------------------------------------------------------------------- |
| `size`        | `sm` `md` `md-lg` `lg`           | `md`    | The size of the label, hint, description, help and error. Follows the global default size. |
| `name`        | `string`                 | `-`     | The field's path in the schema, used to read its error from the surrounding form.   |
| `label`       | `string`                 | `-`     | The label bound to the control.                                                     |
| `description` | `string`                 | `-`     | Text under the label.                                                               |
| `hint`        | `string`                 | `-`     | Text beside the label, for example "Optional".                                      |
| `help`        | `string`                 | `-`     | Text under the control while there is no error.                                     |
| `error`       | `string` `boolean`       | `-`     | A message that replaces the form's, or `true` to mark the field invalid.            |
| `required`    | `boolean`                | `false` | Adds a `*` to the label.                                                            |
| `fieldErrors` | `push` `float` `reserve` | `push`  | How the error takes room. Follows the `fieldErrors` of `NForm`.                     |

### NFormField slots

| Slot          | Description                                                                         |
| ------------- | ----------------------------------------------------------------------------------- |
| `default`     | The control, with `{ id, invalid, error, describedBy }` to wire any other control.  |
| `label`       | Replaces the label text.                                                            |
| `description` | Replaces the description.                                                           |
| `hint`        | Replaces the hint.                                                                  |
| `help`        | Replaces the help text.                                                             |
| `error`       | Replaces the error message, with `{ error }`.                                       |

## Theming

`NFormField` text sizes are `--n-field-fs` (label and description, default `0.875rem`) and `--n-field-help-fs` (hint, help and error, default `0.8125rem`), with `-sm` and `-lg` variants for `size`. The tokens below size the controls.

Size tokens are CSS variables. Override them after the `noofpi-ui` import.

```css
:root {
  --n-input-h: 3rem;
}
```

| Variable                         | Description                                          |
| -------------------------------- | ---------------------------------------------------- |
| `--n-input-h`                    | Height of the input. Default `2.25rem`.              |
| `--n-input-px`                   | Horizontal padding. Default `0.75rem`.               |
| `--n-input-fs`                   | Font size. Default `0.875rem`.                       |
| `--n-input-h-sm` `--n-input-h-lg`   | Height for `size="sm"` and `size="lg"`. Default `1.75rem` and `2.75rem`.   |
| `--n-input-h-md-lg`                 | Height for `size="md-lg"`. Default `2.5rem`.                               |
| `--n-input-px-sm` `--n-input-px-lg` | Horizontal padding for `sm` and `lg`. Default `0.625rem` and `1rem`.       |
| `--n-input-fs-sm` `--n-input-fs-lg` | Font size for `sm` and `lg`. Default `0.8125rem` and `1rem`.               |

## CSS classes

Besides the variables, every part can be styled by its class with plain CSS after the `noofpi-ui` import. The component styles live in `@layer components`, so your unlayered CSS overrides them without `!important`.

- `.n-input`
- `.n-input-wrap`
- `.n-input-addon`
- `.n-input-prepend`
- `.n-input-field`
- `.n-input-leading`
- `.n-input-trailing`
- `.n-input-append`
- `.n-field`
- `.n-field-head`
- `.n-field-label`
- `.n-field-required`
- `.n-field-hint`
- `.n-field-description`
- `.n-field-error`
- `.n-field-help`
- `.n-field-space`

The state is exposed as attributes, so you can style it without extra classes.

| Attribute | Values |
| --- | --- |
| `data-size` | `sm` `md-lg` `lg` |
| `data-addon` | Present when set. |
| `data-leading` | Present when set. |
| `data-trailing` | Present when set. |
| `data-invalid` | Present when set. |
| `data-errors` | `float` `reserve` |
