---
title: NEmptyState
description: Polished guidance for empty, first-run, and no-result screens.
---

# NEmptyState

Give users a clear next step when a list, dashboard, or search has no content.

::component-example{name="empty-state/basic"}
::

## Content

Use `title` and `description`, or replace either with the `title` and default slots. The `media`
slot can provide an illustration instead of an icon. Add one or more `NButton` actions with
`actions`.

## Icon size

`iconSize` sets the size of the icon, in pixels or as a CSS size such as `3rem`. The box around it
follows.

::component-example{name="empty-state/icon-size"}
::

## API

| Prop          | Type                                                               | Default   | Description                        |
| ------------- | ------------------------------------------------------------------ | --------- | ---------------------------------- |
| `as`          | `string` `Component`                                               | `div`     | Element or component to render.    |
| `title`       | `string`                                                           | `-`       | Main heading.                      |
| `description` | `string`                                                           | `-`       | Supporting text.                   |
| `icon`        | `string` `Component`                                               | `-`       | Illustration icon.                 |
| `iconSize`    | `number` `string`                                                  | `1.75rem` | Size of the icon.                  |
| `color`       | `primary` `secondary` `neutral` `success` `info` `warning` `error` | `primary` | Accent color.                      |
| `size`        | `sm` `md` `md-lg` `lg`                                                     | `md`      | Overall spacing and maximum width. |
| `actions`     | `EmptyStateAction[]`                                               | `[]`      | NButton props, plus `onClick`.     |

### Slots

| Slot      | Description                            |
| --------- | -------------------------------------- |
| `media`   | Custom illustration instead of `icon`. |
| `title`   | Custom title instead of `title` prop.  |
| `default` | Custom description content.            |
| `actions` | Custom action layout.                  |

## CSS classes

Every part can be styled by its class with plain CSS after the `noofpi-ui` import. The component styles live in `@layer components`, so your unlayered CSS overrides them without `!important`.

- `.n-empty-state`
- `.n-empty-state-media`
- `.n-empty-state-icon`
- `.n-empty-state-heading`
- `.n-empty-state-title`
- `.n-empty-state-description`
- `.n-empty-state-actions`

The state is exposed as attributes, so you can style it without extra classes.

| Attribute | Values |
| --- | --- |
| `data-color` | `success` `secondary` `info` `warning` `error` `neutral` |
| `data-size` | `sm` `lg` |
