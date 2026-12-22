---
title: NSticky
description: Sticks its content to the top or bottom edge of the viewport.
---

# NSticky

A wrapper that sticks its content to the top (or the bottom) edge as the page scrolls, for a toolbar, a table header or an action bar. Give it a background, because the content scrolls behind it.

::component-example{name="sticky/basic"}
::

## Bottom

`bottom` sticks it to the bottom edge, at that distance in pixels, instead of the top. `top` is the distance from the top and is `0` by default.

::component-example{name="sticky/bottom"}
::

## Stuck state

The default slot gets `stuck`, and `v-model:stuck` reports it, so you can change the content while it sticks. `shadow` adds a shadow while it is stuck.

```vue
<NSticky v-model:stuck="stuck" shadow :top="64" class="bg-white">
  <template #default="{ stuck }">
    {{ stuck ? 'Pinned' : 'In place' }}
  </template>
</NSticky>
```

The stuck state follows the scroll of the page. Inside a box that scrolls on its own the content still sticks, but `stuck` and `shadow` don't change. The `top` or `bottom` offset is measured from the edge of the viewport, so use the height of a sticky header above it, for example `:top="64"`.

## API

### Props

| Prop     | Type                 | Default | Description                                                          |
| -------- | -------------------- | ------- | -------------------------------------------------------------------- |
| `top`    | `number`             | `0`     | The distance in pixels from the top edge where it sticks.            |
| `bottom` | `number`             | `-`     | The distance in pixels from the bottom edge. Sticks to the bottom instead of the top. |
| `zIndex` | `number`             | `10`    | The `z-index` of the element.                                        |
| `shadow` | `boolean`            | `false` | Adds a shadow while it is stuck.                                     |
| `stuck`  | `boolean`            | `false` | Whether it is stuck right now, bound with `v-model:stuck`.           |
| `as`     | `string` `Component` | `div`   | The element or component to render.                                  |

### Slots

| Slot      | Props         | Description                    |
| --------- | ------------- | ------------------------------ |
| `default` | `{ stuck }`   | The content. `stuck` is whether it is stuck. |

## Theming

Override the shadows after the `noofpi-ui` import.

```css
:root {
  --n-sticky-shadow: 0 2px 8px rgb(0 0 0 / 0.2);
}
```

| Variable                   | Description                                         |
| -------------------------- | --------------------------------------------------- |
| `--n-sticky-shadow`        | The shadow of a stuck element at the top.           |
| `--n-sticky-shadow-bottom` | The shadow of a stuck element at the bottom.        |

## CSS classes

- `.n-sticky`

| Attribute     | Values            |
| ------------- | ----------------- |
| `data-stuck`  | Present when stuck. |
| `data-shadow` | Present when set. |
| `data-edge`   | `top` `bottom`    |
