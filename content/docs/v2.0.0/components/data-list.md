---
title: NDataList
description: Label and value rows for facts and settings.
---

# NDataList

Label and value rows with a line between them, for facts and settings that don't need a table. The
label is muted at the start and the value emphasized at the end, so it follows right-to-left
layouts. Put it in an `NCard` for a boxed look.

::component-example{name="data-list/basic"}
::

## Sizes

`size` changes the row padding and the font size.

::component-example{name="data-list/sizes"}
::

## Dividers

Rows are separated by a line. Set `divided` to `false` to remove it.

::component-example{name="data-list/divided"}
::

## Icon and color

`icon` shows a tinted tile before the `title`. `color` tints the tile. `icon` accepts an Iconify
class, any other class, or a Vue component. See [Icons](/docs/icons).

::component-example{name="data-list/icon-color"}
::

## Custom cells

The `label` and `value` slots replace the content of every row and receive the `item` and its
`index`.

::component-example{name="data-list/slots"}
::

## Extra rows

The default slot renders after the rows of `items`. Use the `n-data-list-row`, `n-data-list-label`
and `n-data-list-value` classes on a `div`, `dt` and `dd` to match the rest.

::component-example{name="data-list/extra-rows"}
::

## Long values

Set `truncate` to keep each label whole and cut a long value with an ellipsis, with the full text
as a tooltip. A parent that is a flex item needs `min-w-0` (`min-width: 0`), or it grows to fit the
text and nothing is cut. A custom `value` slot needs its own truncating element, such as
`<span class="truncate">`, around the text.

::component-example{name="data-list/truncate"}
::

## Copyable rows

Set `copyable` on an item to show a copy button next to its label that copies the value. A row
without a value has no button. `copyColor` sets the color of the buttons, and `copyLabel` and
`copiedLabel` name them for screen readers.

::component-example{name="data-list/copyable"}
::

## API

### Props

| Prop      | Type                                                               | Default   | Description                                                              |
| --------- | ------------------------------------------------------------------ | --------- | ------------------------------------------------------------------------ |
| `items`   | `DataListItem[]`                                                   | `[]`      | The rows to show.                                                        |
| `title`   | `string`                                                           | `-`       | A heading above the rows.                                                |
| `icon`    | `string` `Component`                                               | `-`       | An Iconify class, another class, or a component, shown before the title. |
| `color`   | `primary` `secondary` `neutral` `success` `info` `warning` `error` | `primary` | The color of the icon tile.                                              |
| `size`    | `sm` `md` `md-lg` `lg`                                                     | `md`      | The row padding and font size.                                           |
| `divided` | `boolean`                                                          | `true`    | Draws a line between the rows.                                           |
| `truncate` | `boolean`                                                         | `false`   | Keeps the labels whole and cuts long values with an ellipsis.            |
| `copyColor` | `primary` `secondary` `neutral` `success` `info` `warning` `error` | `primary` | The color of the copy buttons of `copyable` rows.                       |
| `copyLabel` | `string`                                                         | `Copy`    | The accessible name of the copy buttons.                                 |
| `copiedLabel` | `string`                                                       | `Copied`  | The accessible name of a copy button right after copying.                |
| `as`      | `string` `Component`                                               | `div`     | The element or component to render.                                      |

### Slots

| Slot      | Description                                                      |
| --------- | ---------------------------------------------------------------- |
| `title`   | Replaces the `title`.                                            |
| `icon`    | Replaces the icon tile.                                          |
| `label`   | The content of a row label, with `{ item, index }`.              |
| `value`   | The content of a row value, with `{ item, index }`.              |
| `default` | Extra rows after `items`, written as `n-data-list-row` elements. |

### DataListItem

| Field   | Type              | Description                                   |
| ------- | ----------------- | --------------------------------------------- |
| `label` | `string`          | The name of the row, muted, at the start.     |
| `value` | `string` `number` | The value of the row, emphasized, at the end. |
| `copyable` | `boolean`      | Shows a copy button next to the label that copies the value. Default `false`. |

## Theming

Override the tokens after the `noofpi-ui` import.

```css
:root {
  --n-data-list-py-md: 0.5rem;
  --n-data-list-value: var(--ui-primary-700);
}
```

| Variable                  | Description                                                                                                   |
| ------------------------- | ------------------------------------------------------------------------------------------------------------- |
| `--n-data-list-py-{size}` | Vertical padding of a row. `sm` is `0.5rem`, `md` `0.75rem` and `lg` `1rem`.                                  |
| `--n-data-list-fs-{size}` | Font size. `sm` is `0.8125rem`, `md` `0.875rem` and `lg` `1rem`.                                              |
| `--n-data-list-border`    | The color of the lines. The default is `--ui-neutral-300`, or `--ui-neutral-700` in dark mode.                |
| `--n-data-list-label`     | The color of the labels. The default is `--ui-neutral-500`, or `--ui-neutral-400` in dark mode.               |
| `--n-data-list-value`     | The color of the values and the title. The default is `--ui-neutral-900`, or `--ui-neutral-100` in dark mode. |

`{size}` is one of `sm` `md` `md-lg` `lg`.

## CSS classes

Besides the variables, every part can be styled by its class with plain CSS after the `noofpi-ui` import. The component styles live in `@layer components`, so your unlayered CSS overrides them without `!important`.

- `.n-data-list`
- `.n-data-list-row`
- `.n-data-list-head`
- `.n-data-list-icon`
- `.n-data-list-title`
- `.n-data-list-body`
- `.n-data-list-label`
- `.n-data-list-value`
- `.n-data-list-copy`

The state is exposed as attributes, so you can style it without extra classes.

| Attribute | Values |
| --- | --- |
| `data-color` | `primary` `neutral` `success` `secondary` `info` `warning` `error` |
| `data-size` | `md` `sm` `md-lg` `lg` |
| `data-divided` | Present when set. |
| `data-truncate` | Present when set. |
