---
title: NSelect
description: An accessible dropdown select with single and multiple modes.
---

# NSelect

A dropdown list of options from `items`. The trigger is a `role="combobox"` button and the list is a
`listbox`, so it is fully keyboard and screen reader friendly.

::component-example{name="select/basic" height="320px"}
::

## Multiple

With `multiple`, the `v-model` is an array of values and the list stays open while you pick. The
chosen options stay checked in the list and the trigger shows their labels joined with commas.

::component-example{name="select/multiple" height="320px"}
::

## Badges

With `multiple`, add `badges` to show the chosen options as badges, wrapping onto more lines. Style
them with `badgeVariant` and `badgeColor`; an `icon` of the item shows in its badge.

::component-example{name="select/badges" height="320px"}
::

## Icons and descriptions

An item can have an `icon` and a `description`. The icon also shows in the trigger.

::component-example{name="select/icons-descriptions" height="320px"}
::

## Countries

`useCountries` from `noofpi-ui/countries` returns the countries as items: the ISO 3166-1 code as `value`, the name as `label` and a circle flag as `icon`. It takes an options object:

| Option      | Type                                  | Default | Description                                                                                  |
| ----------- | ------------------------------------- | ------- | -------------------------------------------------------------------------------------------- |
| `locale`    | `"en"` `"he"` (value, ref or getter)  | `"en"`  | The language of the names.                                                                   |
| `iconClass` | `string`                              | -       | Classes for each flag. Use a size class such as `size-6`: `NSelect` sets the icon size itself, so a text size like `text-xl` has no effect there. |

It needs the optional peers `i18n-iso-countries` and `@iconify-json/circle-flags`. The flags are inline SVG, so no CSS setup is needed.

```bash
bun add i18n-iso-countries
bun add -d @iconify-json/circle-flags
```

```vue
<script setup lang="ts">
import { useCountries } from 'noofpi-ui/countries';
const country = ref('IL');
const countries = useCountries();
</script>

<template>
  <NSelect v-model="country" :items="countries" />
</template>
```

## Item slot

The `item` slot replaces the content of every option and of the trigger. It receives the `item` and
whether it is `selected`. With `multiple` it only applies to the list.

::component-example{name="select/item-slot" height="320px"}
::

## In a form field

Inside an `NFormField`, the trigger carries the field's `id`, `aria-invalid` and `aria-describedby`.
Use `name` to submit the value with a surrounding `form` through a hidden input; with `multiple` it
submits one input per value.

::component-example{name="select/in-field" height="360px"}
::

## Sizes

`size` is `sm`, `md` or `lg`, and `md` is the default. It sets the height, horizontal padding and font size of the trigger, and the height and font size of the options in the list.

```vue
<NSelect :items="items" size="sm" />
<NSelect :items="items" size="lg" />
```

The trigger uses the `--n-input-*` tokens, and `sm` and `lg` use their `-sm` and `-lg` variants (`--n-input-h-sm`, `--n-input-px-lg` and so on, see [NInput](/docs/forms/input#theming)). The options use the row tokens shared with [NMenu](/docs/navigation/menu#theming): `--n-item-h`, `--n-item-fs` and `--n-item-py`, with `-sm` and `-lg` variants. Without a `size` the select follows the [global default size](/docs/config-provider).

## Disabled and invalid

Use `invalid` to mark a select invalid outside an `NFormField`. When there is no field label, give
it a `label` as its accessible name.

::component-example{name="select/states"}
::

## Keyboard

Arrow keys, `Home` and `End` move between enabled options. `Enter` or `Space` opens the list and
chooses the active option, `Escape` closes it (and only it, not a dialog around the select), and typing jumps to an option by its label. The list
opens upward when there is no room below.

## Placement

The list is teleported to the `body` and positioned next to the trigger, so a container that clips its overflow, such as a table, a card or a dialog body, can't cut it off. It follows the trigger on scroll and resize.

The list opens above an `NDialog`, `NDrawer` and `NPopover`. If you raised `--n-dialog-z` or `--n-popover-z`, raise `--n-select-z` above them too.

## API

### Props

| Prop           | Type                                                               | Default   | Description                                                                 |
| -------------- | ------------------------------------------------------------------ | --------- | --------------------------------------------------------------------------- |
| `v-model`      | `unknown` `unknown[]`                                              | `-`       | The selected `value`, or an array of values with `multiple`.                |
| `items`        | `SelectItem[]`                                                     | -         | The options. Required.                                                      |
| `placeholder`  | `string`                                                           | `-`       | Shown while nothing is selected.                                            |
| `name`         | `string`                                                           | `-`       | The native `name` of the hidden input that submits the value with a `form`. |
| `label`        | `string`                                                           | `-`       | The accessible name when there is no `NFormField` label.                    |
| `multiple`     | `boolean`                                                          | `false`   | Allows several values and keeps the list open while picking.                |
| `badges`       | `boolean`                                                          | `false`   | With `multiple`, shows the chosen options as badges instead of text.        |
| `badgeVariant` | `solid` `outline` `soft` `subtle`                                  | `subtle`  | The `NBadge` variant of the badges.                                         |
| `badgeColor`   | `primary` `secondary` `neutral` `success` `info` `warning` `error` | `primary` | The `NBadge` color of the badges.                                           |
| `size`         | `sm` `md` `lg`                                                     | `md`      | The size of the trigger. Follows the global default size.                   |
| `invalid`      | `boolean`                                                          | `false`   | Marks the select invalid without an `NFormField` around it.                 |
| `disabled`     | `boolean`                                                          | `false`   | Disables the select.                                                        |

### Slots

| Slot   | Description                                                                                    |
| ------ | ---------------------------------------------------------------------------------------------- |
| `item` | Replaces the content of an option and of the trigger, with `{ item, selected }` as slot props. |

### SelectItem

| Field         | Type                 | Description                                      |
| ------------- | -------------------- | ------------------------------------------------ |
| `label`       | `string`             | The text of the option.                          |
| `value`       | `unknown`            | The value written to the `v-model`.              |
| `description` | `string`             | Text under the label in the list.                |
| `icon`        | `string` `Component` | An Iconify class, another class, or a component. |
| `disabled`    | `boolean`            | Makes the option unselectable.                   |

## Theming

The list is styled with CSS variables. Override them after the `noofpi-ui` import. The trigger uses
the `--n-input-*` tokens of [NInput](/docs/forms/input), and `size="sm"` and `size="lg"` use their `-sm` and `-lg` variants (`--n-input-h-sm`, `--n-input-h-lg`, `--n-input-px-sm`, `--n-input-px-lg`, `--n-input-fs-sm` and `--n-input-fs-lg`, default `1.75rem`, `2.75rem`, `0.625rem`, `1rem`, `0.8125rem` and `1rem`).

```css
:root {
  --n-select-max-h: 20rem;
}
```

| Variable            | Description                                                                |
| ------------------- | -------------------------------------------------------------------------- |
| `--n-select-max-h`  | Maximum height of the list. Default `16rem`.                               |
| `--n-item-h` `--n-item-fs` `--n-item-py` | Height, font size and vertical padding of an option, shared with [NMenu](/docs/navigation/menu#theming). Default `2.25rem`, `0.875rem` and `0.25rem`, with `-sm` and `-lg` variants for `size` (not `--n-item-py`). |
| `--n-select-offset` | Gap between the trigger and the list. Default `0.375rem`.                  |
| `--n-select-z`      | `z-index` of the open select. Default `75`, above a dialog (`60`) and a popover (`70`). |
| `--n-select-bg`     | Background of the list. Default `#fff`, neutral 900 in dark.               |
| `--n-select-border` | Border of the list. Default neutral 200, neutral 800 in dark.              |
| `--n-select-fg`     | Text color of the list. Default neutral 800, neutral 100 in dark.          |
| `--n-select-muted`  | Color of descriptions. Default neutral 500, neutral 400 in dark.           |
| `--n-select-hover`  | Background of the active option. Default neutral 100, neutral 800 in dark. |
| `--n-select-shadow` | Shadow of the list.                                                        |

## CSS classes

Besides the variables, every part can be styled by its class with plain CSS after the `noofpi-ui` import. The component styles live in `@layer components`, so your unlayered CSS overrides them without `!important`.

- `.n-select`
- `.n-select-trigger`
- `.n-select-value`
- `.n-select-label`
- `.n-select-icon`
- `.n-select-chevron`
- `.n-select-list`
- `.n-select-option`
- `.n-select-option-text`
- `.n-select-description`
- `.n-select-check`
- `.n-select-enter-active`
- `.n-select-leave-active`
- `.n-select-enter-from`
- `.n-select-leave-to`

The state is exposed as attributes, so you can style it without extra classes.

| Attribute | Values |
| --- | --- |
| `data-open` | Present when set. |
| `data-side` | `bottom` `top` |
| `data-disabled` | Present when set. |
| `data-placeholder` | Present when set. |
| `data-badges` | Present when set. |
| `data-active` | Present when set. |
