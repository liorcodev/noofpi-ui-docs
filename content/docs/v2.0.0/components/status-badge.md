---
title: NStatusBadge
description: A badge with a status dot, colored from your own map of statuses.
---

# NStatusBadge

A [NBadge](/docs/components/badge) with a status dot. `status` is the value from your data, and `statuses` is your own map of values to how each one looks. There are no built-in statuses, and a value that isn't in the map is shown as it is, in neutral.

::component-example{name="status-badge/basic"}
::

## Statuses

Each entry of `statuses` is `{ color, label, pulse }`, and every field is optional. `label` replaces the text, which is useful for translations, and `pulse` sends a ring out of the dot, for example for a live state. With `prefers-reduced-motion` the ring stays still.

```ts
const statuses = {
  active: { color: 'success', label: 'Active' },
  live: { color: 'info', label: 'Live', pulse: true }
};
```

## Appearance

`variant` defaults to `soft` and `pill` to `true`. `label`, `color` and `pulse` on the component override the ones of the status, and the default slot replaces the text.

::component-example{name="status-badge/variants"}
::

## API

### Props

| Prop       | Type                                                               | Default   | Description                                                        |
| ---------- | ------------------------------------------------------------------ | --------- | ------------------------------------------------------------------ |
| `status`   | `string` `number`                                                  | `-`       | The value from your data. It is looked up in `statuses`.           |
| `statuses` | `Record<string, StatusBadgeItem>`                                  | `-`       | Your statuses, by value.                                           |
| `label`    | `string`                                                           | `-`       | Replaces the text.                                                 |
| `color`    | `primary` `secondary` `neutral` `success` `info` `warning` `error` | `-`       | Replaces the color of the status. Default: that of the status, or `neutral`. |
| `variant`  | `solid` `outline` `soft` `subtle`                                  | `soft`    | The visual style.                                                  |
| `size`     | `xs` `sm` `md` `md-lg` `lg` `xl`                                           | `md`      | The size of the badge.                                             |
| `pulse`    | `boolean`                                                          | `false`   | Replaces the `pulse` of the status.                                |
| `pill`     | `boolean`                                                          | `true`    | Fully rounds the ends of the badge.                                |

### StatusBadgeItem

| Field   | Type                                                               | Description                                          |
| ------- | ------------------------------------------------------------------ | ---------------------------------------------------- |
| `color` | `primary` `secondary` `neutral` `success` `info` `warning` `error` | The color. Default `neutral`.                        |
| `label` | `string`                                                           | The text shown instead of the status value.          |
| `pulse` | `boolean`                                                          | The dot sends out a ring.                            |

### Slots

| Slot      | Description            |
| --------- | ---------------------- |
| `default` | Replaces the text.     |

## Theming

It is an [NBadge](/docs/components/badge#theming), so the `--n-badge-*` tokens size it, and the dot follows the size and the color of the text.

## CSS classes

Every part can be styled by its class with plain CSS after the `noofpi-ui` import. The component styles live in `@layer components`, so your unlayered CSS overrides them without `!important`.

- `.n-status-badge`
- `.n-status-dot`

The badge also has the [NBadge classes and attributes](/docs/components/badge#css-classes), and these:

| Attribute      | Values                                  |
| -------------- | --------------------------------------- |
| `data-status`  | The `status` value.                     |
| `data-pulse`   | On the dot, present when it pulses.     |
