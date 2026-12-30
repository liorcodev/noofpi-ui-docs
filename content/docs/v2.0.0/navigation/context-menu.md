---
title: NContextMenu
description: A menu that opens at the pointer on right click, long press or the keyboard.
---

# NContextMenu

Wrap an area and give it `items`. The menu opens at the pointer on right click, on a long press for touch, and with `Shift+F10` or the context menu key. It takes the same `items` as [NMenu](/docs/navigation/menu) and stays inside the viewport.

::component-example{name="context-menu/basic"}
::

## Items

Pass an array of arrays to split the items into groups divided by separators. `icon`, `shortcut`, `to`, `color: "error"`, `variant`, `disabled` and `onSelect` work as in `NMenu`. `variant` (`solid`, `outline`, `soft`, `subtle`, `ghost` or `link`) sets how a row looks at rest, and defaults to `ghost`. `onSelect` runs when an item is chosen, and `event.preventDefault()` keeps the menu open. The menu also emits `select`.

## Keyboard

Make the wrapped area focusable (for example with `tabindex="0"`) so that `Shift+F10` and the context menu key can open the menu from the keyboard. Arrow keys, `Home` and `End` move between items, `Escape` closes the menu and returns focus, and `Tab` closes it. Give the menu a `label` as its accessible name.

## Disabled

With `disabled` the browser's own context menu is kept.

## Sizes

`size` is `sm`, `md`, `md-lg` or `lg`, and `md` is the default. It sizes the panel like [NMenu](/docs/navigation/menu#sizes), and without it the menu follows the [global default size](/docs/config-provider).

```vue
<NContextMenu :items="items" size="sm">
  <div>Right click here</div>
</NContextMenu>
```

## API

### Props

| Prop       | Type                              | Default | Description                                                          |
| ---------- | --------------------------------- | ------- | -------------------------------------------------------------------- |
| `items`    | `MenuItem[]` `MenuItem[][]`       | `[]`    | The items, or groups of items divided by separators.                 |
| `size`     | `sm` `md` `md-lg` `lg`                    | `md`    | The size of the panel. Follows the global default size.              |
| `linkAs`   | `string` `Component`              | `a`     | The element or component that renders items with `to`, such as `NoofpiLink`. |
| `label`    | `string`                          | `-`     | The accessible name of the menu.                                     |
| `to`       | `string` `HTMLElement` `false`    | `body`  | Teleport target, or `false` to render in place.                      |
| `disabled` | `boolean`                         | `false` | Keeps the browser's own context menu.                                |
| `open`     | `boolean`                         | `false` | The open state, bound with `v-model:open`.                           |

### Slots

| Slot      | Description                                                                          |
| --------- | ------------------------------------------------------------------------------------ |
| `default` | The area that opens the menu. Gets `{ open }`.                                       |
| `header`  | Content above the items.                                                             |
| `item`    | Replaces the content of an item. Gets `{ item }`.                                    |

### Events

| Event    | Payload    | Description                     |
| -------- | ---------- | ------------------------------- |
| `select` | `MenuItem` | Emitted when an item is chosen. |

## Theming

The panel uses the [NMenu](/docs/navigation/menu#theming) tokens, plus two of its own.

| Variable                   | Description                                         |
| -------------------------- | --------------------------------------------------- |
| `--n-context-menu-z`       | `z-index` of the open menu. Default `80`.           |
| `--n-menu-fs` `--n-menu-item-h` `--n-menu-px` `--n-menu-icon` | Font size, item height, item padding and icon size, shared with [NMenu](/docs/navigation/menu#theming), with `-sm` and `-lg` variants for `size`. |
| `--n-context-menu-origin`  | `transform-origin` of the open animation. Default `left top`. |

## CSS classes

Besides the variables, every part can be styled by its class with plain CSS after the `noofpi-ui` import. The component styles live in `@layer components`, so your unlayered CSS overrides them without `!important`.

- `.n-context-menu`
- `.n-context-menu-panel`
- `.n-menu-header`
- `.n-menu-separator`
- `.n-menu-label`
- `.n-menu-label-text`
- `.n-menu-label-description`
- `.n-menu-item`
- `.n-menu-icon`
- `.n-menu-item-label`
- `.n-menu-shortcut`
- `.n-context-menu-enter-active`
- `.n-context-menu-leave-active`
- `.n-context-menu-enter-from`
- `.n-context-menu-leave-to`
