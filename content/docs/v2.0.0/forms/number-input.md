---
title: NNumberInput
description: A number field with decrement and increment buttons.
---

# NNumberInput

A number field with minus and plus buttons. `v-model` is a `number`, or `undefined` while the input is empty.

::component-example{name="number-input/basic"}
::

## Step

`step` is the amount per button press or arrow key. Decimal steps don't drift, so `9.99` plus `0.05` is exactly `10.04`.

::component-example{name="number-input/step"}
::

## Empty value

Clearing the input sets the model to `undefined`. Typed text is committed on blur or Enter and clamped to `min` and `max`; text that isn't a number reverts.

::component-example{name="number-input/empty"}
::

## Glass

`glass` gives the minus and plus buttons a glass look, and `glassShadow` set to `false` removes its shadow. Set them for many controls with `glass` of [NConfigProvider](/docs/config-provider#glass-look), or with its `numberInput` prop for every number input.

::component-example{name="number-input/glass"}
::

## Sizes

`size` is `sm`, `md`, `md-lg` or `lg`, and `md` is the default. It sets the height and font size of the field, and the width of the buttons follows its height.

```vue
<NNumberInput size="sm" />
<NNumberInput size="lg" />
```

The tokens are the ones of `NInput`, listed under [Theming](#theming). Without a `size` the field follows the [global default size](/docs/config-provider).

## States

::component-example{name="number-input/states"}
::

## Button labels

`decrementLabel` and `incrementLabel` set the `aria-label` of the buttons. Translate them or make them specific.

::component-example{name="number-input/labels"}
::

## Form field

Inside an `NFormField` the input gets the `id`, `aria-invalid` and `aria-describedby`, and shows the error of its `name`. See [NFormField](/docs/forms/input).

::component-example{name="number-input/form-field"}
::

## Keyboard and accessibility

The input is a `spinbutton` with `aria-valuenow`, `aria-valuemin` and `aria-valuemax`.

| Key                   | Action                                  |
| --------------------- | --------------------------------------- |
| `ArrowUp` `ArrowDown` | Change the value by one `step`.         |
| `PageUp` `PageDown`   | Change the value by 10 steps.           |
| `Home` `End`          | Jump to `min` or `max`, when set.       |
| `Enter`               | Commit the typed text.                  |

## API

Native attributes such as `placeholder` and `name` go to the `<input>`, while `class` and `style` go to the wrapper.

### Props

| Prop             | Type      | Default      | Description                                                              |
| ---------------- | --------- | ------------ | ------------------------------------------------------------------------ |
| `modelValue`     | `number`  | `-`          | The value, bound with `v-model`. `undefined` while the input is empty.   |
| `min`            | `number`  | `-`          | The lower bound. Values are clamped and the decrement button disables.   |
| `max`            | `number`  | `-`          | The upper bound. Values are clamped and the increment button disables.   |
| `step`           | `number`  | `1`          | The amount per button press or arrow key.                                |
| `size`           | `sm` `md` `md-lg` `lg` | `md`    | The size of the field. Follows the global default size.                  |
| `invalid`        | `boolean` | `false`      | Marks the input invalid without an `NFormField`.                         |
| `disabled`       | `boolean` | `false`      | Disables the input and both buttons.                                     |
| `decrementLabel` | `string`  | `Decrease`   | The `aria-label` of the decrement button.                                |
| `incrementLabel` | `string`  | `Increase`   | The `aria-label` of the increment button.                                |
| `glass`          | `boolean` | `false`      | The glass look of the buttons.                                           |
| `glassShadow`    | `boolean` | `true`       | `false` removes the shadow of the glass look.                            |
| `glassSheen`     | `boolean` | `true`       | `false` removes the hover sheen of the glass look.                       |

## Theming

The height and font size follow the input tokens from [NFormField and NInput](/docs/forms/input).

| Variable       | Description                                                       |
| -------------- | ----------------------------------------------------------------- |
| `--n-input-h`  | Height of the field and width of each button. Default `2.25rem`.  |
| `--n-input-fs` | Font size. Default `0.875rem`.                                    |
| `--n-number-button-hover` | Background of a hovered `+` or `-` button. Default `--ui-hover`. |

`size="sm"` and `size="lg"` set `--n-input-h`, `--n-input-px` and `--n-input-fs` on the field from `--n-input-h-sm`, `--n-input-h-lg`, `--n-input-px-sm`, `--n-input-px-lg`, `--n-input-fs-sm` and `--n-input-fs-lg`. Their defaults are `1.75rem`, `2.75rem`, `0.625rem`, `1rem`, `0.8125rem` and `1rem`. `size="md-lg"` only sets the height, from `--n-input-h-md-lg` (`2.5rem`).

## CSS classes

Besides the variables, every part can be styled by its class with plain CSS after the `noofpi-ui` import. The component styles live in `@layer components`, so your unlayered CSS overrides them without `!important`.

- `.n-number-input`
- `.n-number`
- `.n-number-button`

The state is exposed as attributes, so you can style it without extra classes.

| Attribute | Values |
| --- | --- |
| `data-size` | `sm` `md-lg` `lg` |
| `data-invalid` | Present when set. |
| `data-disabled` | Present when set. |
| `data-glass` | On the buttons: present with `glass`, `flat` without its shadow, `no-sheen` without its sheen. |
