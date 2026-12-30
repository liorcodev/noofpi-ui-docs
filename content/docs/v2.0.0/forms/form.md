---
title: NForm
description: A form that validates with a Zod schema or useDoofpiForm.
---

# NForm

A `<form>` that validates with a Zod schema (3 or 4) and hands the errors to its fields. Pass a `schema` and the `state` to validate, and `NFormField` shows each field's error.

::component-example{name="form/basic"}
::

## Slot props

The default slot receives `errors` (by field path), `submit`, `validate` and `reset`. `type="submit"` and `type="reset"` buttons inside the form work as usual, and the browser's own validation is off (`novalidate`) so the schema decides.

::component-example{name="form/slot-props"}
::

## Events

`submit` fires with the parsed data when the state is valid. `error` fires with the field errors otherwise: keys are paths such as `user.email` or `tags.0`, and issues on the whole value are under `""`.

::component-example{name="form/events"}
::

## Template ref

The component exposes `submit()`, `validate()`, `reset()` and `errors` through a template ref. `validate()` returns whether the values are valid without submitting.

::component-example{name="form/template-ref"}
::

## Field errors

An error adds a line under its field, which moves the content below it. `fieldErrors` changes that for every field of the form, and the `fieldErrors` of an [NFormField](/docs/forms/input) wins over it.

| Value     | Description                                                                                   |
| --------- | --------------------------------------------------------------------------------------------- |
| `push`    | The default. The error adds a line.                                                           |
| `float`   | The error sits in the gap under the field, and each field gets a little more space under it. With `help`, the error takes its place. |
| `reserve` | A line is always kept under each field.                                                       |

A floating error that wraps onto a second line, or sits in a layout with a smaller gap, can overlap what follows.

::component-example{name="form/field-errors"}
::

## With useDoofpiForm

The `form` prop takes the result of noofpi's [`useDoofpiForm`](https://liorcodev.github.io/noofpi-docs/docs/doofpi/forms), so the browser and the doofpi endpoint share one schema. It validates, submits, and maps the server's 400 errors onto the fields. `schema` and `state` are ignored when `form` is set, and the slot also receives `submitting`. Put each input in an `NFormField` with its `name`, and it shows that field's error, from the schema or the server. A bare `<input>` has no styling and no error. This needs the noofpi framework, so the example is not live.

```vue
<script setup lang="ts">
import { createUser } from "../../shared/schemas"; // also the endpoint's `input`

const form = useDoofpiForm(createUser, {
  initial: { email: "" },
  onSubmit: (data) => client.users.create.write(data),
});
</script>

<template>
  <NForm :form="form" @submit="created = $event">
    <template #default="{ submitting }">
      <NFormField name="email" label="Email" required>
        <NInput v-model="form.values.email" type="email" />
      </NFormField>
      <NButton type="submit" label="Create" :loading="submitting" />
    </template>
  </NForm>
</template>
```

## Submitting before the script runs

The `<form>` has `method="post"`. A server-rendered form can be submitted before the page's script runs, for example on a slow connection or when a script fails to load. The browser then submits it itself and sends the values in the request body. With the default `GET` they would be in the URL, and so in the browser history and the server logs.

## Sizes

`size` is `sm`, `md`, `md-lg` or `lg`, and `md` is the default. It sets the gap between the fields through `--n-form-gap` (`0.75rem`, `1rem` and `1.25rem`, with `-sm` and `-lg` variants). The fields keep their own `size`. Without a `size` the form follows the [global default size](/docs/config-provider).

## API

### Props

| Prop          | Type                       | Default | Description                                                                          |
| ------------- | -------------------------- | ------- | ------------------------------------------------------------------------------------ |
| `form`        | `NoofpiFormLike`           | `-`     | The result of `useDoofpiForm()`, which validates, submits and maps the server errors. |
| `size`        | `sm` `md` `md-lg` `lg`             | `md`    | The gap between the fields. Follows the global default size.                         |
| `schema`      | `FormSchema`               | `-`     | A Zod schema validated against `state` on submit, ignored with `form`.               |
| `state`       | `object`                   | `-`     | The reactive values to validate, ignored with `form`.                                |
| `disabled`    | `boolean`                  | `false` | Makes submitting do nothing.                                                         |
| `fieldErrors` | `push` `float` `reserve`   | `push`  | How the errors of the fields take room.                                              |

### Slots

| Slot      | Description                                                                                                                         |
| --------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| `default` | The form content, with `{ errors, submitting, submit, validate, reset }`. `submitting` is only set with `form`. |

### Events

| Event    | Payload                  | Description                                                                          |
| -------- | ------------------------ | ------------------------------------------------------------------------------------ |
| `submit` | `unknown`                | The parsed data with `schema` and `state`, or what `onSubmit` returned with `form`.  |
| `error`  | `Record<string, string[]>` | Validation failed: the field errors by path, with `""` for the whole value.        |

### Exposed

| Member       | Description                                                  |
| ------------ | ------------------------------------------------------------ |
| `submit()`   | Validates, then submits. Emits `submit` or `error`.          |
| `validate()` | Validates without submitting and returns whether it is valid. |
| `reset()`    | Clears the errors, or resets the `form`.                     |
| `errors`     | The current field errors.                                    |

## CSS classes

Every part can be styled by its class with plain CSS after the `noofpi-ui` import. The component styles live in `@layer components`, so your unlayered CSS overrides them without `!important`.

- `.n-form`

The state is exposed as attributes, so you can style it without extra classes.

| Attribute | Values |
| --- | --- |
| `data-size` | `sm` `lg` |
| `data-invalid` | Present when set. |

A field with `float` or `reserve` also has a `data-errors` attribute with that value.
