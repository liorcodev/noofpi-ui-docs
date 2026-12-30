---
title: NCheckbox
description: A styled checkbox bound to a boolean or an array.
---

# NCheckbox

A styled checkbox with its label beside it. `v-model` is a `boolean`.

::component-example{name="checkbox/basic"}
::

## Array model

Give each checkbox a `value` and bind them to one array. The array holds the values of the checked
boxes.

::component-example{name="checkbox/array"}
::

## Custom label

The default slot replaces `label`, so the label can hold markup such as a link.

::component-example{name="checkbox/slot"}
::

## States

`disabled` is a native attribute, and `invalid` marks the checkbox without an `NFormField`.

::component-example{name="checkbox/states"}
::

## Glass

`glass` gives the box a glass look, and `glassShadow` set to `false` removes its shadow. Set them for many controls with `glass` of [NConfigProvider](/docs/config-provider#glass-look), or for every checkbox with its `checkbox` prop.

::component-example{name="checkbox/glass"}
::

## Sizes

`size` is `sm`, `md`, `md-lg` or `lg`, and `md` is the default. It sets the size of the box and the font size of the label.

```vue
<NCheckbox size="sm" label="Remember me" />
<NCheckbox size="lg" label="Remember me" />
```

Without a `size` the checkbox follows the [global default size](/docs/config-provider).

## Form field

Inside an `NFormField` the checkbox gets the `id`, `aria-invalid` and `aria-describedby`, and the
field shows the schema error. See [NFormField](/docs/forms/input).

::component-example{name="checkbox/form-field"}
::

## API

Native attributes (`name`, `value`, `disabled`, ...) go to the `<input>`, while `class` and `style`
go to the wrapper.

### Props

| Prop         | Type                                                               | Default   | Description                                          |
| ------------ | ------------------------------------------------------------------ | --------- | ---------------------------------------------------- |
| `modelValue` | `boolean` `unknown[]`                                              | `-`       | A boolean, or an array shared by several checkboxes. |
| `label`      | `string`                                                           | `-`       | The text beside the box. The default slot works too. |
| `color`      | `primary` `secondary` `neutral` `success` `info` `warning` `error` | `primary` | The color of the checked box.                        |
| `size`       | `sm` `md` `md-lg` `lg`                                             | `md`      | The size of the box and the label. Follows the global default size. |
| `size`       | `sm` `md` `md-lg` `lg`                                             | `md`      | The size of the box and the label. Follows the global default size. |
| `invalid`    | `boolean`                                                          | `false`   | Marks the checkbox invalid without an `NFormField`.  |
| `glass`      | `boolean`                                                          | `false`   | The glass look.                                      |
| `glassShadow` | `boolean`                                                         | `true`    | `false` removes the shadow of the glass look.        |

### Slots

| Slot      | Description                            |
| --------- | -------------------------------------- |
| `default` | The label content, instead of `label`. |

## Theming

Override the tokens after the `noofpi-ui` import. They apply to the checkboxes and radios.

```css
:root {
  --n-check-size: 1.125rem;
}
```

| Variable                                | Description                                                       |
| --------------------------------------- | ----------------------------------------------------------------- |
| `--n-check-size`                        | Width and height of the box. Default `1rem`.                      |
| `--n-check-fs`                          | Font size of the label. Default `0.875rem`.                       |
| `--n-check-size-sm` `--n-check-size-lg` | Box size for `sm` and `lg`. Default `0.875rem` and `1.25rem`.     |
| `--n-check-fs-sm` `--n-check-fs-lg`     | Label size for `sm` and `lg`. Default `0.8125rem` and `1rem`.     |

## CSS classes

Besides the variables, every part can be styled by its class with plain CSS after the `noofpi-ui` import. The component styles live in `@layer components`, so your unlayered CSS overrides them without `!important`.

- `.n-checkbox`
- `.n-checkbox-input`
- `.n-checkbox-label`

The state is exposed as attributes, so you can style it without extra classes.

| Attribute | Values |
| --- | --- |
| `data-size` | `sm` `lg` |
| `data-glass` | On the input: present with `glass`, `flat` without its shadow. |
