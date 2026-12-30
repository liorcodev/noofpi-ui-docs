---
title: NPhoneInput
description: A phone number field with a country dropdown.
---

# NPhoneInput

A country dropdown and a number field. The value is `+` and digits, such as `+972501234567`, or `null` when empty. It is exported from `noofpi-ui/countries`, like [NCountry](/docs/components/country), because it needs the optional peers `i18n-iso-countries` and `@iconify-json/circle-flags`.

```bash
bun add i18n-iso-countries
bun add -d @iconify-json/circle-flags
```

The vite plugin auto-imports `NPhoneInput` when both are installed. Otherwise import it from `noofpi-ui/countries`.

::component-example{name="phone-input/basic"}
::

## Value

`v-model` is the international number and `v-model:country` the ISO 3166-1 alpha-2 code, `US` by default.

- A number typed or pasted with `+` or `00` selects its country.
- A leading `0` of a national number is left out of the value, except in countries where it is part of the number, such as Italy.
- The number is limited to the 15 digits of E.164.
- A value set from outside is split into country and number, and is not rewritten.

## Countries and language

`countries` limits the dropdown to those codes. `locale` is the language of the country names, `en` (the default) or `he`.

::component-example{name="phone-input/countries"}
::

## In a form field

The label, hint and errors of an `NFormField` belong to the number field. `name` adds a hidden input that submits the value with a surrounding `<form>`.

::component-example{name="phone-input/form-field"}
::

`class` and `style` go on the wrapper, and every other attribute, such as `readonly` or `autofocus`, on the number field.

## API

### Props

| Prop              | Type                   | Default        | Description                                                  |
| ----------------- | ---------------------- | -------------- | ------------------------------------------------------------ |
| `v-model`         | `string` `null`        | `null`         | The number as `+` and digits.                                |
| `v-model:country` | `string`               | `US`           | The ISO 3166-1 alpha-2 code.                                 |
| `countries`       | `string[]`             | all            | The allowed country codes.                                   |
| `locale`          | `en` `he`              | `en`           | The language of the country names.                           |
| `size`            | `sm` `md` `md-lg` `lg` | `md`           | The size of both fields. Follows the global default size.    |
| `placeholder`     | `string`               | `-`            | The placeholder of the number field.                         |
| `name`            | `string`               | `-`            | Submits the value with a form.                               |
| `invalid`         | `boolean`              | `false`        | Marks the field invalid without an `NFormField`.             |
| `disabled`        | `boolean`              | `false`        | Disables both fields.                                        |
| `label`           | `string`               | `Phone number` | The accessible name without an `NFormField` label.           |
| `countryLabel`    | `string`               | `Country`      | The accessible name of the country dropdown.                 |

## CSS classes

- `.n-phone-input`
- `.n-phone-input-country`
- `.n-phone-input-number`

It is always laid out left to right. The fields are an [NSelect](/docs/forms/select#theming) and an [NInput](/docs/forms/input#theming), so their tokens apply.
