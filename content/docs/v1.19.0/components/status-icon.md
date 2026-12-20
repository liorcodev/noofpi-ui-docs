---
title: NStatusIcon
description: An icon for one of two states, such as verified or not.
---

# NStatusIcon

An icon that shows one of two states, such as an email that is verified or needs verification. `value` picks between `on` and `off`, each an `{ icon, color, label }` that you pass. Without a `value` nothing is shown.

::component-example{name="status-icon/basic"}
::

## Icons and colors

`icon` takes an Iconify class, any other class, or a Vue component, and `color` takes a semantic color. The class of an Iconify icon, such as `i-lucide-badge-check`, must appear as a plain string in your source so Tailwind includes it, so define the states in your script instead of building the class names. See [Icons](/docs/icons).

## Size

The icon is sized by its font size, like [NIcon](/docs/icons). Use a class such as `text-xl` to change it.

::component-example{name="status-icon/size"}
::

## Accessibility

The `label` is the accessible name of the icon and also its tooltip, so a screen reader announces the state. Give each state a label that says what it means.

## API

### Props

| Prop    | Type              | Default | Description                                                     |
| ------- | ----------------- | ------- | --------------------------------------------------------------- |
| `value` | `boolean`         | `-`     | `true` shows `on` and `false` shows `off`. Without it nothing is shown. |
| `on`    | `StatusIconItem`  | `-`     | What is shown when `value` is `true`.                           |
| `off`   | `StatusIconItem`  | `-`     | What is shown when `value` is `false`.                          |

### StatusIconItem

| Field   | Type                                                               | Description                                  |
| ------- | ------------------------------------------------------------------ | -------------------------------------------- |
| `icon`  | `string` `Component`                                               | An Iconify class, another class, or a component. |
| `color` | `primary` `secondary` `neutral` `success` `info` `warning` `error` | The color of the icon.                       |
| `label` | `string`                                                           | The accessible name and tooltip.             |

## Theming

The icon takes its color from the `--ui-{color}-500` token of its color, or `--ui-{color}-400` in dark mode. Change those tokens to retheme it.

## CSS classes

Every part can be styled by its class with plain CSS after the `noofpi-ui` import. The component styles live in `@layer components`, so your unlayered CSS overrides them without `!important`.

- `.n-status-icon`

The state is exposed as attributes, so you can style it without extra classes.

| Attribute    | Values                                                             |
| ------------ | ------------------------------------------------------------------ |
| `data-color` | `primary` `neutral` `success` `secondary` `info` `warning` `error` |
