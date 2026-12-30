---
title: NBreadcrumb
description: A trail of links that shows where the page sits in the site.
---

# NBreadcrumb

Pass `items`. Each has a `label` and, for a link, a `to`. The last item is the current page and renders as text with `aria-current="page"`.

::component-example{name="breadcrumb/basic"}
::

## Icons and separator

`icon` on an item adds a leading icon. `separatorIcon` changes the icon between items, and the `separator` slot replaces it.

::component-example{name="breadcrumb/icons"}
::

## Collapsing

`maxItems` collapses the middle items into `…` when there are more of them. The first item and the last `maxItems - 1` stay.

::component-example{name="breadcrumb/collapsed"}
::

## Sizes

::component-example{name="breadcrumb/sizes"}
::

## Router links

Links are plain `a` elements. Set `linkAs` to `RouterLink` or `NoofpiLink`, and `to` is passed on to it.

```vue
<NBreadcrumb :items="items" :link-as="NoofpiLink" />
```

## With useBreadcrumb

In a noofpi app, [`useBreadcrumb`](https://liorcodev.github.io/noofpi-docs/docs/v5.2.0/core-concepts/breadcrumb) builds `items` from the current route, one crumb per path segment. Its items are the same `{ label, to?, icon? }` objects, so pass them straight in. It leaves `to` off folders without a page and off the current page, and a page can name its own crumb with `setLabel`.

```vue
<script setup lang="ts">
import { NoofpiLink } from "noofpi/runtime";

const { items } = useBreadcrumb({
  home: { label: "Home", icon: "i-lucide-house", to: "/dashboard" },
  skip: 1,
});
</script>

<template>
  <NBreadcrumb :items="items" :link-as="NoofpiLink" />
</template>
```

## Accessibility

It is a `nav` landmark labelled by `label`, with an ordered list inside. The current page has `aria-current="page"`. The separators are hidden from assistive technology, and the arrows flip in right-to-left layouts.

## API

### Props

| Prop            | Type                            | Default                   | Description                                                     |
| --------------- | ------------------------------- | ------------------------- | --------------------------------------------------------------- |
| `items`         | `BreadcrumbItem[]`              | `[]`                      | The trail. See below.                                           |
| `linkAs`        | `string` `Component`            | `a`                       | The component used for links, such as `NoofpiLink`.               |
| `separatorIcon` | `string`                        | `i-lucide-chevron-right`  | The icon between items.                                         |
| `maxItems`      | `number`                        | `0`                       | Collapses the middle items above this count. `0` never collapses. |
| `size`          | `sm` `md` `md-lg` `lg`                  | `md`                      | The text size.                                                  |
| `label`         | `string`                        | `Breadcrumb`              | The accessible name of the navigation.                          |

### Item

| Field    | Type     | Description                                         |
| -------- | -------- | --------------------------------------------------- |
| `label`  | `string` | The text.                                           |
| `to`     | `string` | The link target. Without it the item is plain text. |
| `target` | `string` | The link `target`, such as `_blank`.                |
| `icon`   | `string` | A leading icon.                                     |

### Slots

| Slot        | Description                    |
| ----------- | ------------------------------ |
| `separator` | Replaces the separator icon.   |

## Theming

Colors are CSS variables. Override them after the `noofpi-ui` import.

```css
:root {
  --n-breadcrumb-current: var(--ui-primary-600);
}
```

| Variable                   | Description                       |
| -------------------------- | --------------------------------- |
| `--n-breadcrumb-fg`        | Color of the links.               |
| `--n-breadcrumb-hover`     | Color of a hovered link.          |
| `--n-breadcrumb-current`   | Color of the current page.        |
| `--n-breadcrumb-separator` | Color of the separators.          |

## CSS classes

Besides the variables, every part can be styled by its class with plain CSS after the `noofpi-ui` import. The component styles live in `@layer components`, so your unlayered CSS overrides them without `!important`.

- `.n-breadcrumb`
- `.n-breadcrumb-list`
- `.n-breadcrumb-separator`
- `.n-breadcrumb-ellipsis`
- `.n-breadcrumb-sr`
- `.n-breadcrumb-entry`
- `.n-breadcrumb-item`

The state is exposed as attributes, so you can style it without extra classes.

| Attribute | Values |
| --- | --- |
| `data-size` | `sm` `lg` |
| `data-current` | Present when set. |
