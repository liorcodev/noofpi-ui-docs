---
title: NDrawer
description: A panel that slides in from an edge of the screen.
---

# NDrawer

A side sheet: an [NDialog](/docs/feedback/dialog) that slides in from an edge, for mobile navigation, filters and forms. It takes the same props, slots and `v-model:open`.

::component-example{name="drawer/placement" height="240px"}
::

## Placement

`placement` is `end` by default. `start` and `end` follow the text direction, so they flip in right-to-left layouts. `top` and `bottom` panels span the viewport, and `size` sets the width of the side ones.

## API

`NDrawer` takes the props and slots of `NDialog`, with a different `placement`.

| Prop          | Type                           | Default      | Description                                                |
| ------------- | ------------------------------ | ------------ | ---------------------------------------------------------- |
| `title`       | `string`                       | `-`          | The heading, also the accessible name.                     |
| `description` | `string`                       | `-`          | Text under the title.                                      |
| `label`       | `string`                       | `-`          | The accessible name when there is no `title`.              |
| `placement`   | `start` `end` `top` `bottom`   | `end`        | The edge the drawer slides from.                           |
| `size`        | `sm` `md` `md-lg` `lg` `xl` `full`     | `md`         | The width of the panel.                                    |
| `dismissible` | `boolean`                      | `true`       | Closes on `Escape` and on a click outside the panel.       |
| `close`       | `boolean`                      | `true`       | Shows the close button.                                    |
| `closeIcon`   | `string` `Component`           | `i-lucide-x` | The icon of the close button.                              |
| `closeLabel`  | `string`                       | `Close`      | The accessible name of the close button.                   |
| `to`          | `string` `HTMLElement` `false` | `body`       | Where the drawer is rendered. `false` renders it in place. |
| `open`        | `boolean`                      | `false`      | The open state, bound with `v-model:open`.                 |

## Slots

| Slot      | Description                             |
| --------- | --------------------------------------- |
| `default` | The content.                            |
| `header`  | Replaces the `title` and `description`. |
| `footer`  | The actions at the bottom.              |

## CSS classes

`NDrawer` renders an `NDialog`, so it has no classes of its own. Style it with the [NDialog classes](/docs/feedback/dialog#css-classes).
