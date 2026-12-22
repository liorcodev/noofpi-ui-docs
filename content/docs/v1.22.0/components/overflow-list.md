---
title: NOverflowList
description: Shows the items that fit in one row and a +N button for the rest.
---

# NOverflowList

Renders a row of items and measures how many fit. The rest move into a "+N" button that opens a popover listing them. It fits chips, tags and badges in a narrow card. Drag the corner of the box to resize it.

::component-example{name="overflow-list/basic"}
::

`items` is any array. The `item` slot renders one item and gets `{ item, index }`. The same slot renders the items in the popover.

## Limit and custom button

`max` shows at most that many items, however much room there is. The `overflow` slot replaces the "+N" button and gets `{ items, count }`, the hidden items and their number.

::component-example{name="overflow-list/max-slot"}
::

## Measuring

All the items render first so they can be measured, then only the ones that fit stay. The list measures again when `items` or `max` change and when the row is resized. If the content of an item changes without `items` changing, call `refresh()` on the component ref.

## API

### Props

| Prop        | Type                 | Default | Description                                                 |
| ----------- | -------------------- | ------- | ----------------------------------------------------------- |
| `items`     | `unknown[]`          | `-`     | The items. Required.                                        |
| `max`       | `number`             | `-`     | The most items to show.                                     |
| `moreLabel` | `string`             | `more`  | The accessible name of the "+N" button, after the count.    |
| `as`        | `string` `Component` | `div`   | The element or component to render.                         |

### Slots

| Slot       | Props                                | Description                                              |
| ---------- | ------------------------------------ | -------------------------------------------------------- |
| `item`     | `{ item, index }`                    | One item, in the row and in the popover.                 |
| `overflow` | `{ items, count }`                   | Replaces the "+N" button. `items` are the hidden items.  |

### Methods

| Method      | Description                                                                 |
| ----------- | --------------------------------------------------------------------------- |
| `refresh()` | Measures the items again, after their content changed without `items` changing. |

## CSS classes

Every part can be styled by its class with plain CSS after the `noofpi-ui` import. The component styles live in `@layer components`, so your unlayered CSS overrides them without `!important`. Set the `gap` of the row on `.n-overflow-list`.

- `.n-overflow-list`
- `.n-overflow-list-item`
- `.n-overflow-list-more`
- `.n-overflow-list-popover`
- `.n-overflow-list-popover-item`

| Attribute        | Values                                      |
| ---------------- | ------------------------------------------- |
| `data-measuring` | Present while the items are being measured. |
