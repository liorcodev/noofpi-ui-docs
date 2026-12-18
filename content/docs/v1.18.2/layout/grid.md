---
title: NGrid
description: A grid container with responsive columns, or as many columns as fit.
---

# NGrid

A grid container. `columns` sets the number of equal columns, and `minItemWidth` fits as many as there is room for. It renders a `div`, or the element you give in `as`.

::component-example{name="grid/basic"}
::

## Responsive columns

`columns` is a number from `1` to `12`, or an object with a number per breakpoint, mobile first: `{ base, sm, md, lg, xl, 2xl }`. `base` is below `sm`, and a breakpoint without a value keeps the one before it. `gap`, `align` and `justify` can be responsive too, as in [NFlex](/docs/layout/flex#responsive-values).

::component-example{name="grid/responsive"}
::

## As many columns as fit

`minItemWidth` makes each column at least that wide (any CSS length) and fits as many as the width allows, so the grid needs no breakpoints. It replaces `columns`, and a narrow container never overflows.

::component-example{name="grid/auto-fit"}
::

## Gap and alignment

`gap` is a step of the spacing scale from `0` to `12`, where `4` is `1rem`, or any CSS length such as `"12px"`. `rowGap` and `columnGap` set one axis and win over `gap`. `align` places the items inside their cell, down the column, and `justify` places them across the cell (both take `start`, `center`, `end`, `stretch` or `baseline`). `inline` makes the container `inline-grid`.

::component-example{name="grid/justify"}
::

`justify` is `justify-items`, so it moves the items, not the columns. The columns that `columns` and `minItemWidth` create fill the whole grid, so there is no room to move them. To place columns of a fixed width, add your own class, such as `justify-center`.

## API

Other attributes, such as `class`, go to the root element.

### Props

| Prop           | Type                                           | Default | Description                                                              |
| -------------- | ---------------------------------------------- | ------- | ------------------------------------------------------------------------ |
| `as`           | `string` `Component`                           | `div`   | The element or component to render.                                      |
| `columns`      | `number` per breakpoint                        | `-`     | Equal columns, from `1` to `12`.                                         |
| `minItemWidth` | `string`                                       | `-`     | Fits as many columns as there is room for, each at least this wide. Replaces `columns`. |
| `gap`          | `number` per breakpoint, or `string`           | `-`     | Space between the items: a step from `0` to `12`, or a CSS length.      |
| `rowGap`       | `number` `string`                              | `-`     | Space between the rows. A step or a CSS length.                          |
| `columnGap`    | `number` `string`                              | `-`     | Space between the columns. A step or a CSS length.                       |
| `align`        | `LayoutAlign` or per breakpoint                | `-`     | Items inside their cell, down the column: `start`, `center`, `end`, `stretch` or `baseline`. |
| `justify`      | `LayoutAlign` or per breakpoint                | `-`     | Items inside their cell, across (`justify-items`): `start`, `center`, `end`, `stretch` or `baseline`. |
| `inline`       | `boolean`                                      | `false` | Behaves like text in a line (`inline-grid`).                             |

### Slots

| Slot      | Description        |
| --------- | ------------------ |
| `default` | The grid items.    |

## CSS classes

- `.n-grid`
