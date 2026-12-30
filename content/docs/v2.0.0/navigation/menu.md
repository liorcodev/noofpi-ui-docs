---
title: NMenu
description: A dropdown menu for actions and user menus.
---

# NMenu

A dropdown menu. The default slot is the trigger: a button, or an avatar for a user menu.

::component-example{name="menu/basic" height="240px"}
::

## Groups, icons and shortcuts

Pass an array of arrays to split the items into groups divided by separators. `icon` adds a leading icon, `shortcut` a display-only hint at the end of the row, and `color: "error"` marks a destructive action.

::component-example{name="menu/groups" height="340px"}
::

## Variants

`variant` sets how an item looks at rest. It takes the same values as `NButton`: `solid`, `outline`, `soft`, `subtle`, `ghost` and `link`. The default is `ghost`, a plain row that is tinted on hover. The row is colored by its `color`, so a variant and a `color` combine, for example a `solid` `error` item for a destructive action.

::component-example{name="menu/variants" height="380px"}
::

## Disabled

An item with `disabled` can't be chosen or focused. With `disabled` on the menu, it doesn't open.

::component-example{name="menu/disabled" height="240px"}
::

## Links

An item with `to` renders a link instead of a button. `target` is passed on, and `rel="noopener noreferrer"` is added for `_blank`. Use `linkAs` to render the links with a router component such as `NoofpiLink`. The menu closes after a click on a link, also when the router component handles the click itself.

::component-example{name="menu/links" height="240px"}
::

## User menu

`type: "label"` is a non-interactive heading, with an optional `description` for details such as an email. An avatar isn't focusable, so the menu turns it into a `role="button"` that works with the keyboard.

For the usual menu of a signed-in user, [NUserMenu](/docs/components/user-menu) builds this for you from a `name`, a `description`, a `badge` and an `avatar`.

::component-example{name="menu/user-menu" height="320px"}
::

### Badge

A label can also carry a `badge`, shown under the description. It takes the props of [NBadge](/docs/components/badge), such as `label`, `color`, `variant`, `icon`, `size` and `pill`.

::component-example{name="menu/user-badge" height="340px"}
::

## Placement

`placement` is a preference. When the menu doesn't fit, it opens on the other side of the trigger, or aligns to the trigger's other edge, so a button at the edge of the window never pushes it off screen. The position is worked out when the menu opens, and again when the page scrolls or the window is resized.

::component-example{name="menu/placement" height="240px"}
::

## Inside a table or card

The panel is teleported to the `body` and positioned next to its trigger, so a container that clips its overflow, such as a table, a card or a scrolling box, can't cut the menu off. Open the menu of the last row below.

::component-example{name="menu/in-table" height="360px"}
::

Set `to` to another element or selector to teleport the panel there, or to `false` to render it in place, inside the menu's own element.

The panel opens above an `NDialog`, `NDrawer` and `NPopover`. If you raised `--n-dialog-z` or `--n-popover-z`, raise `--n-menu-z` above them too.

## Slots

The default slot gets `{ open }`, so the trigger can react to the state. `header` renders above the items, and `item` replaces the content of every item.

::component-example{name="menu/slots" height="300px"}
::

## Selecting items and open state

`onSelect` runs when an item is chosen, and `event.preventDefault()` keeps the menu open. The menu also emits `select`. Bind the open state with `v-model:open`.

::component-example{name="menu/events" height="240px"}
::

## Sizes

`size` is `sm`, `md`, `md-lg` or `lg`, and `md` is the default. It sets the font size, the height of the rows and the size of the icons. The rows are `1.75rem`, `2.25rem`, `2.5rem` and `2.75rem` high, the same as the rows of [NSidebar](/docs/layout/dashboard#theming), [NSelect](/docs/forms/select#theming) and the links of [NHeader](/docs/layout/header#theming). An icon taller than the row makes the row grow. The panel is teleported to the body, so the size is applied to the panel itself.

```vue
<NMenu :items="items" size="sm">
  <NButton label="Open" />
</NMenu>
```

Without a `size` the menu follows the [global default size](/docs/config-provider).

`gap` sets the space between the items with any CSS length, for example `gap="0.125rem"`. By default the items touch.

## Width

By default the panel is as wide as its content, at least `--n-menu-min-w`. `width` gives it a fixed width with any CSS length, for example `width="16rem"`. Long text wraps instead of widening the panel.

## Accessibility

The trigger gets `aria-haspopup` and `aria-expanded`. Arrow keys, `Home` and `End` move between items, `Escape` closes the menu (not a dialog around it) and returns focus to the trigger, and `Tab` closes it and continues from the trigger. Give the menu a `label` as its accessible name.

## API

### Props

| Prop        | Type                                                             | Default        | Description                                                                |
| ----------- | ---------------------------------------------------------------- | -------------- | -------------------------------------------------------------------------- |
| `items`     | `MenuItem[]` `MenuItem[][]`                                      | `[]`           | The items, or groups of items divided by separators.                       |
| `placement` | `bottom-start` `bottom` `bottom-end` `top-start` `top` `top-end` | `bottom-start` | Where the menu opens, relative to its trigger.                             |
| `size`      | `sm` `md` `md-lg` `lg`                                                   | `md`           | The size of the panel. Follows the global default size.                    |
| `linkAs`    | `string` `Component`                                             | `a`            | The element or component that renders items with `to`, such as `NoofpiLink`. |
| `label`     | `string`                                                         | `-`            | The accessible name of the menu.                                           |
| `to`        | `string` `HTMLElement` `false`                                   | `body`         | Where the panel is teleported. `false` renders it in place.                |
| `gap`       | `string`                                                         | `-`            | The space between the items, any CSS length such as `"0.125rem"`. Defaults to `--n-menu-gap` (`0`). |
| `width`     | `string`                                                         | `-`            | A fixed width of the panel, any CSS length such as `"16rem"`. Defaults to the width of the content. |
| `disabled`  | `boolean`                                                        | `false`        | Prevents the menu from opening.                                            |
| `open`      | `boolean`                                                        | `false`        | The open state, bound with `v-model:open`.                                 |

### MenuItem

| Field         | Type                           | Default | Description                                                              |
| ------------- | ------------------------------ | ------- | ------------------------------------------------------------------------ |
| `type`        | `item` `label` `separator`     | `item`  | A regular item, a non-interactive heading, or a divider.                 |
| `label`       | `string`                       | `-`     | The text of the item or heading.                                         |
| `description` | `string`                       | `-`     | Text under a `label` heading.                                            |
| `badge`       | `BadgeProps`                   | `-`     | A badge under a `label` heading, with any [NBadge](/docs/components/badge) props. |
| `icon`        | `string` `Component`           | `-`     | Leading icon: an Iconify class, another class, or a component.           |
| `to`          | `string`                       | `-`     | Makes the item a link: the `href` of an `a`, or the `to` of `linkAs`.    |
| `target`      | `string`                       | `-`     | The `target` of the link, such as `_blank`.                              |
| `color`       | `ButtonColor`                  | `neutral` | The color of the item. Use `error` for destructive actions.            |
| `variant`     | `ButtonVariant`                | `ghost` | How the item looks at rest: `solid`, `outline`, `soft`, `subtle`, `ghost` or `link`. |
| `shortcut`    | `string`                       | `-`     | A display-only hint at the end of the row, such as `Ctrl K`.             |
| `disabled`    | `boolean`                      | `false` | Prevents the item from being chosen.                                     |
| `onSelect`    | `(event: Event) => void`       | `-`     | Called when the item is chosen. `event.preventDefault()` keeps the menu open. |

### Slots

| Slot      | Description                                                                              |
| --------- | ---------------------------------------------------------------------------------------- |
| `default` | The trigger, such as an `NButton` or an `NAvatar`. Gets `{ open }`.                      |
| `header`  | Content above the items, such as the signed-in user.                                     |
| `item`    | Replaces the content of an item. Gets `{ item }`.                                        |

### Events

| Event    | Payload    | Description                                    |
| -------- | ---------- | ---------------------------------------------- |
| `select` | `MenuItem` | Emitted when an item is chosen.                |

## Theming

Override the tokens after the `noofpi-ui` import.

```css
:root {
  --n-menu-min-w: 14rem;
}
```

| Variable           | Description                                         |
| ------------------ | --------------------------------------------------- |
| `--n-menu-min-w`   | Minimum width of the panel. Default `12rem`.        |
| `--n-menu-fs`      | Font size of the panel. Default `--n-item-fs` (`0.875rem`). |
| `--n-menu-item-h`  | Height of an item. Default `--n-item-h` (`2.25rem`). |
| `--n-menu-py`      | Vertical padding of a label and the header. Default `0.5rem`. |
| `--n-menu-px`      | Horizontal padding of an item. Default `0.625rem`.  |
| `--n-menu-icon`    | Size of the icons. Default `--n-item-icon` (`1.125rem`). |
| `--n-menu-fs-sm` `--n-menu-fs-lg`     | Font size for `sm` and `lg`. Default `0.8125rem` and `1rem`. |
| `--n-menu-item-h-sm` `--n-menu-item-h-lg` | Item height for `sm` and `lg`. Default `1.75rem` and `2.75rem`. |
| `--n-menu-item-h-md-lg` | Item height for `md-lg`. Default `2.5rem`. |
| `--n-menu-py-sm` `--n-menu-py-lg`     | Label padding for `sm` and `lg`. Default `0.375rem` and `0.625rem`. |
| `--n-menu-px-sm` `--n-menu-px-lg`     | Item padding for `sm` and `lg`. Default `0.5rem` and `0.75rem`. |
| `--n-menu-icon-sm` `--n-menu-icon-lg` | Icon size for `sm` and `lg`. Default `1rem` and `1.25rem`. |
| `--n-item-h` `--n-item-fs` `--n-item-icon` `--n-item-py` | Row tokens shared by the menu, the sidebar, the select, the header links and the tabs, so their rows have the same height. Default `2.25rem`, `0.875rem`, `1.125rem` and `0.25rem`, each with `-sm` and `-lg` variants (not `--n-item-py`). Change one of them to change all those rows at once. |
| `--n-menu-offset`  | Gap between the trigger and the panel. Default `0.375rem`. |
| `--n-menu-z`       | `z-index` of the open menu. Default `75`, above a dialog (`60`) and a popover (`70`). |
| `--n-menu-bg`      | Panel background. Default `#fff`, dark `--ui-neutral-900`. |
| `--n-menu-border`  | Panel border color. Default `--ui-neutral-200`, dark `--ui-neutral-800`. |
| `--n-menu-fg`      | Text color. Default `--ui-neutral-800`, dark `--ui-neutral-100`. |
| `--n-menu-muted`   | Color of descriptions and shortcuts. Default `--ui-neutral-500`, dark `--ui-neutral-400`. |
| `--n-menu-hover`   | Background of the focused item. Default `--ui-hover`. The highlight clears when the pointer leaves the panel. |
| `--n-menu-gap`     | Space between the items. Default `0`. Set by `gap`. |
| `--n-menu-shadow`  | Panel shadow.                                       |

## CSS classes

Besides the variables, every part can be styled by its class with plain CSS after the `noofpi-ui` import. The component styles live in `@layer components`, so your unlayered CSS overrides them without `!important`.

- `.n-menu`
- `.n-menu-trigger`
- `.n-menu-panel`
- `.n-menu-header`
- `.n-menu-separator`
- `.n-menu-label`
- `.n-menu-label-text`
- `.n-menu-label-description`
- `.n-menu-label-badge`
- `.n-menu-item`
- `.n-menu-icon`
- `.n-menu-item-label`
- `.n-menu-shortcut`
- `.n-menu-enter-active`
- `.n-menu-leave-active`
- `.n-menu-enter-from`
- `.n-menu-leave-to`

The state is exposed as attributes, so you can style it without extra classes.

| Attribute | Values |
| --- | --- |
| `data-open` | Present when set. |
| `data-size` | `sm` `md-lg` `lg` |
| `data-color` | `primary` `success` `secondary` `info` `warning` `error` `neutral` |
| `data-variant` | `soft` `subtle` `outline` `solid` `link` |
