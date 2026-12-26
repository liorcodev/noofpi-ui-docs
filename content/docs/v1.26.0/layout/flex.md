---
title: NFlex
description: A flex container with props for direction, gap, alignment and wrapping, responsive per breakpoint.
---

# NFlex

A flex container. It replaces `class="flex flex-col gap-4 items-center"` with props, and each of them can change at a breakpoint. It renders a `div`, or the element you give in `as`.

::component-example{name="flex/basic"}
::

## Direction and gap

`direction` is `row` (the default), `column`, `row-reverse` or `column-reverse`. `gap` is a step of the spacing scale from `0` to `12`, where `4` is `1rem`, or any CSS length such as `"12px"`. `rowGap` and `columnGap` set one axis and win over `gap`, and take a step or a CSS length too.

## Responsive values

`direction`, `align`, `justify`, `wrap` and a numeric `gap` take an object with a value per breakpoint, mobile first: `{ base, sm, md, lg, xl, 2xl }`. `base` is below `sm`, and a breakpoint without a value keeps the one before it.

::component-example{name="flex/responsive"}
::

A `gap` that is a CSS length is set inline, so it has no breakpoints. Use steps when the gap has to change.

## Alignment and wrapping

`align` places the items across the direction (`start`, `center`, `end`, `stretch` or `baseline`, default `stretch`), and `justify` along it (`start`, `center`, `end`, `between`, `around` or `evenly`). `wrap` lets the items go to a new line, and `wrap="reverse"` stacks the lines the other way. `inline` makes the container `inline-flex`.

::component-example{name="flex/align-wrap"}
::

## Filling the parent

`fill` takes the `min-height` of the parent, so the container can center its content in it, for example in an [NMain](/docs/layout/main) with `full-height-subtract="header"`.

::component-example{name="flex/fill"}
::

## API

Other attributes, such as `class`, go to the root element.

### Props

| Prop        | Type                                                  | Default | Description                                                                   |
| ----------- | ----------------------------------------------------- | ------- | ----------------------------------------------------------------------------- |
| `as`        | `string` `Component`                                  | `div`   | The element or component to render.                                           |
| `direction` | `FlexDirection` or per breakpoint                     | `row`   | `row`, `column`, `row-reverse` or `column-reverse`.                           |
| `gap`       | `number` per breakpoint, or `string`                  | `-`     | Space between the items: a step from `0` to `12`, or a CSS length.            |
| `rowGap`    | `number` `string`                                     | `-`     | Space between the rows. A step or a CSS length.                               |
| `columnGap` | `number` `string`                                     | `-`     | Space between the columns. A step or a CSS length.                            |
| `align`     | `LayoutAlign` or per breakpoint                       | `-`     | `start`, `center`, `end`, `stretch` or `baseline`.                            |
| `justify`   | `LayoutJustify` or per breakpoint                     | `-`     | `start`, `center`, `end`, `between`, `around` or `evenly`.                    |
| `wrap`      | `boolean` `"reverse"` or per breakpoint               | `false` | Lets the items go to a new line.                                              |
| `inline`    | `boolean`                                             | `false` | Behaves like text in a line (`inline-flex`).                                  |
| `fill`      | `boolean`                                             | `false` | Takes the `min-height` of the parent.                                         |

### Slots

| Slot      | Description        |
| --------- | ------------------ |
| `default` | The flex items.    |

## CSS classes

- `.n-flex`
