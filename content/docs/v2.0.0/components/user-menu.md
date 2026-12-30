---
title: NUserMenu
description: The avatar menu of a signed-in user.
---

# NUserMenu

The menu of a signed-in user. An avatar button opens a menu that starts with the user, with `name`, `description` and a `badge` such as the role, and goes on with your `items`. It is built on [NMenu](/docs/navigation/menu).

::component-example{name="user-menu/basic" height="340px"}
::

## Avatar and badge

`avatar` takes the props of [NAvatar](/docs/components/avatar), such as `src`, `color`, `shape` and `bordered`. Without a `src` the initials of `name` are the fallback. `size` sets the size of the avatar. `badge` takes the props of [NBadge](/docs/components/badge) and is shown under the description, for example for the role.

::component-example{name="user-menu/avatar-badge" height="340px"}
::

## Items

`items` are the items of an `NMenu`: a list, or an array of arrays for groups divided by separators. The user is always the first group. An item can have an `icon`, a `color`, a `shortcut`, an `onSelect`, or a `to` to become a link. Use `linkAs` to render the links with a router component such as `NoofpiLink`.

## Custom trigger

The default slot replaces the avatar button and gets `{ open }`. The trigger is the only thing that opens the menu, so give it a name with `aria-label` when it has no text.

::component-example{name="user-menu/trigger" height="340px"}
::

## Placement and width

`placement` is where the menu opens, relative to the avatar, and defaults to `bottom-end`. `width` is the width of the menu and defaults to `16rem`. The menu moves to the other side when it doesn't fit, and is teleported to the `body` like [NMenu](/docs/navigation/menu#placement), so a container that clips its overflow can't cut it off. `to` and `gap` work as they do there.

## Open state

Bind the open state with `v-model:open`. The menu emits `select` with the item that was chosen, and `disabled` prevents it from opening.

## Accessibility

The avatar is a real button named by `label`, and hovering it shows `name` as a tooltip. The menu follows the keyboard behavior of [NMenu](/docs/navigation/menu#accessibility).

## API

### Props

| Prop          | Type                                                             | Default       | Description                                                                          |
| ------------- | ---------------------------------------------------------------- | ------------- | ------------------------------------------------------------------------------------ |
| `name`        | `string`                                                         | `-`           | The heading of the menu, and the source of the initials of the avatar.               |
| `description` | `string`                                                         | `-`           | The text under the name, such as an email.                                           |
| `badge`       | `BadgeProps`                                                     | `-`           | A badge under the description, with any [NBadge](/docs/components/badge) props.      |
| `avatar`      | `AvatarProps`                                                    | `-`           | The props of the avatar. Its `alt` defaults to `name`.                               |
| `size`        | `xxs` `xs` `sm` `md` `md-lg` `lg` `xl` `xxl` or a CSS length             | `md`          | The size of the avatar. Follows the global default size.                             |
| `items`       | `MenuItem[]` `MenuItem[][]`                                      | `[]`          | The items below the user, or groups of items divided by separators.                  |
| `label`       | `string`                                                         | `User menu`   | The accessible name of the avatar button and the menu.                               |
| `placement`   | `bottom-start` `bottom` `bottom-end` `top-start` `top` `top-end` | `bottom-end`  | Where the menu opens, relative to the avatar.                                        |
| `width`       | `string`                                                         | `16rem`       | A fixed width of the menu, any CSS length.                                           |
| `gap`         | `string`                                                         | `-`           | The space between the items, any CSS length.                                         |
| `linkAs`      | `string` `Component`                                             | `a`           | The element or component that renders items with `to`, such as `NoofpiLink`.         |
| `to`          | `string` `HTMLElement` `false`                                   | `body`        | Where the menu is teleported. `false` renders it in place.                           |
| `disabled`    | `boolean`                                                        | `false`       | Prevents the menu from opening.                                                      |
| `open`        | `boolean`                                                        | `false`       | The open state, bound with `v-model:open`.                                           |

### Slots

| Slot      | Description                                                    |
| --------- | -------------------------------------------------------------- |
| `default` | The trigger, instead of the avatar button. Gets `{ open }`.    |

### Events

| Event    | Payload    | Description                     |
| -------- | ---------- | ------------------------------- |
| `select` | `MenuItem` | Emitted when an item is chosen. |

## Theming

The menu is an [NMenu](/docs/navigation/menu#theming), so it is themed with the `--n-menu-*` tokens. The avatar is themed with the [NAvatar](/docs/components/avatar#theming) tokens.

## CSS classes

Every part can be styled by its class with plain CSS after the `noofpi-ui` import. The component styles live in `@layer components`, so your unlayered CSS overrides them without `!important`.

- `.n-user-menu`
- `.n-user-menu-trigger`

The state is exposed as attributes, so you can style it without extra classes.

| Attribute    | Values                      |
| ------------ | --------------------------- |
| `data-shape` | `circle` `rounded` `square` |
