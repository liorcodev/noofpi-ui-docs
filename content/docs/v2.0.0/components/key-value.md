---
title: NKeyValue
description: A single label and value, for one fact.
---

# NKeyValue

One label and one value, for a fact on a detail page such as an email or a plan. The label is muted and the value emphasized, in the same colors and sizes as a row of [NDataList](/docs/components/data-list). Use `NDataList` for a list of facts and `NKeyValue` when you need just one.

::component-example{name="key-value/basic"}
::

## Inline

By default the label sits above the value. `inline` puts them on one line with the value at the end. `size` is `sm`, `md`, `md-lg` or `lg`. On a narrow screen, a long label wraps between words and leaves room for a button or other value.

::component-example{name="key-value/inline"}
::

## Copy and truncate

`copyable` shows a copy button next to the value that copies it, and it needs a value. `truncate` keeps the label whole and cuts a long value with an ellipsis, with the full text as its `title`. The parent needs `min-width: 0` when it is a flex item.

::component-example{name="key-value/copyable-truncate"}
::

## Slots

The `label` and `value` slots replace the text, for a badge, an icon or a link.

::component-example{name="key-value/slots"}
::

## API

### Props

| Prop          | Type                                                               | Default   | Description                                                            |
| ------------- | ------------------------------------------------------------------ | --------- | ---------------------------------------------------------------------- |
| `label`       | `string`                                                           | `-`       | The name of the pair, muted.                                           |
| `value`       | `string` `number`                                                  | `-`       | The value of the pair, emphasized.                                     |
| `size`        | `sm` `md` `md-lg` `lg`                                                     | `md`      | The font size. Follows the global default size.                        |
| `inline`      | `boolean`                                                          | `false`   | Puts the label and the value on one line, the value at the end.        |
| `truncate`    | `boolean`                                                          | `false`   | Cuts a long value with an ellipsis, showing the full text as its title. |
| `copyable`    | `boolean`                                                          | `false`   | Shows a copy button next to the value. Needs a value.                  |
| `copyColor`   | `primary` `secondary` `neutral` `success` `info` `warning` `error` | `primary` | The color of the copy button.                                          |
| `copyLabel`   | `string`                                                           | `Copy`    | The accessible name of the copy button.                                |
| `copiedLabel` | `string`                                                           | `Copied`  | The accessible name of the copy button right after copying.            |

### Slots

| Slot    | Description                |
| ------- | -------------------------- |
| `label` | Replaces the `label` text. |
| `value` | Replaces the `value` text. |

## Theming

`NKeyValue` uses the tokens of `NDataList`, so one override styles both. Override them after the `noofpi-ui` import.

```css
:root {
  --n-data-list-label: #6b7280;
}
```

| Variable                                                  | Description                                                    |
| --------------------------------------------------------- | -------------------------------------------------------------- |
| `--n-data-list-label`                                     | The color of the label.                                        |
| `--n-data-list-value`                                     | The color of the value.                                        |
| `--n-data-list-fs-sm` `--n-data-list-fs-md` `--n-data-list-fs-lg` | The font size of the `sm`, `md` and `lg` sizes.        |

## CSS classes

Besides the variables, every part can be styled by its class with plain CSS after the `noofpi-ui` import. The component styles live in `@layer components`, so your unlayered CSS overrides them without `!important`.

- `.n-key-value`
- `.n-key-value-label`
- `.n-key-value-value`
- `.n-key-value-text`
- `.n-key-value-copy`

The state is exposed as attributes, so you can style it without extra classes.

| Attribute       | Values            |
| --------------- | ----------------- |
| `data-size`     | `sm` `md` `md-lg` `lg`    |
| `data-inline`   | Present when set. |
| `data-truncate` | Present when set. |
