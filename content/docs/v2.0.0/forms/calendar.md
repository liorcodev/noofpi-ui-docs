---
title: NCalendar
description: An accessible month calendar for picking a date or a date range.
---

# NCalendar

An inline month calendar. Dates are `YYYY-MM-DD` strings, so they are safe to store, send and
compare. Bind a single date with `v-model`. For a dropdown version, see
[NDatePicker](/docs/forms/date-picker).

::component-example{name="calendar/basic" height="400px"}
::

## Range

With `range`, the `v-model` is a `DateRange` of `{ start, end }`. The first click sets `start` (and
`end` becomes `null`), the second completes the range; picking an earlier date swaps the ends. While
a range is half picked, hovering previews it.

::component-example{name="calendar/range" height="430px"}
::

## Limits

`min` and `max` bound the selectable dates, and `isDateDisabled` rules out individual ones. Disabled
dates stay focusable but can't be chosen, and the month buttons stop at the limits. See the
[date picker example](/docs/forms/date-picker#limits).

## Glass

`glass` gives the month arrows a glass look, and `glassShadow` set to `false` removes its shadow. Both can also be set for many controls with [NConfigProvider](/docs/config-provider#glass-look).

::component-example{name="calendar/glass" height="400px"}
::

## Sizes

`size` is `sm`, `md`, `md-lg` or `lg`, and `md` is the default. It sets the size of the days and the font size.

```vue
<NCalendar size="sm" />
<NCalendar size="lg" />
```

`NDatePicker` and `NDateTimePicker` pass their `size` to their calendar. Without a `size` the calendar follows the [global default size](/docs/config-provider).

## Keyboard

Arrow keys move by a day or a week, `Home` and `End` go to the start and end of the week, `PageUp`
and `PageDown` change the month (with `Shift`, the year), and `Enter` or `Space` selects the focused
date. The grid is one tab stop.

## API

### Props

| Prop             | Type                                                               | Default          | Description                                          |
| ---------------- | ------------------------------------------------------------------ | ---------------- | ---------------------------------------------------- |
| `v-model`        | `string` `DateRange` `null`                                        | `-`              | The date, or `{ start, end }` with `range`.          |
| `range`          | `boolean`                                                          | `false`          | Selects a start and an end date.                     |
| `size`           | `sm` `md` `md-lg` `lg`                                                     | `md`             | The size of the days. Follows the global default size. |
| `min`            | `string`                                                           | `-`              | Earliest selectable date.                            |
| `max`            | `string`                                                           | `-`              | Latest selectable date.                              |
| `isDateDisabled` | `(date: string) => boolean`                                        | `-`              | Marks a date as unselectable.                        |
| `weekStart`      | `number`                                                           | `0`              | First day of the week: `0` (Sunday) to `6`.          |
| `locale`         | `string`                                                           | browser          | BCP 47 tag of month, weekday and date names.         |
| `label`          | `string`                                                           | `Calendar`       | The accessible name.                                 |
| `prevLabel`      | `string`                                                           | `Previous month` | The accessible name of the previous month button.    |
| `nextLabel`      | `string`                                                           | `Next month`     | The accessible name of the next month button.        |
| `disabled`       | `boolean`                                                          | `false`          | Disables the calendar.                               |
| `color`          | `primary` `secondary` `neutral` `success` `info` `warning` `error` | `primary`        | The color of the selected days, the range and today. |
| `glass`          | `boolean`                                                          | `false`          | The glass look of the month buttons. Set it for all calendars with `calendar` or `glass` of [NConfigProvider](/docs/config-provider). |
| `glassShadow`    | `boolean`                                                          | `true`           | `false` removes the shadow of the glass look.        |
| `glassSheen`     | `boolean`                                                          | `true`           | `false` removes the hover sheen of the glass look.   |

### Events

| Event    | Description                                         |
| -------- | --------------------------------------------------- |
| `select` | A date was chosen, even if it was already selected. |

### DateRange

| Field   | Type            | Description                               |
| ------- | --------------- | ----------------------------------------- |
| `start` | `string` `null` | The first date.                           |
| `end`   | `string` `null` | The last date, `null` until it is chosen. |

## Theming

Override the tokens after the `noofpi-ui` import. The color tokens (`--n-calendar-range`,
`--n-calendar-selected-*`) are set on `.n-calendar`, so override them there.

| Variable                   | Description                                      |
| -------------------------- | ------------------------------------------------ |
| `--n-calendar-day`         | Width and height of a day. Default `2.25rem`.    |
| `--n-calendar-fs`          | Font size. Default `0.875rem`.                   |
| `--n-calendar-day-sm` `--n-calendar-day-lg` | Day size for `sm` and `lg`. Default `2rem` and `2.75rem`. |
| `--n-calendar-day-md-lg`   | Day size for `md-lg`. Default `2.5rem`.          |
| `--n-calendar-fs-sm` `--n-calendar-fs-lg`   | Font size for `sm` and `lg`. Default `0.8125rem` and `1rem`. |
| `--n-calendar-fg`          | Text color.                                      |
| `--n-calendar-muted`       | Color of weekday names and days of other months. |
| `--n-calendar-hover`       | Background of a hovered day.                     |
| `--n-calendar-range`       | Background of the range band.                    |
| `--n-calendar-selected-bg` | Background of a selected day.                    |
| `--n-calendar-selected-fg` | Text color of a selected day.                    |

## CSS classes

Besides the variables, every part can be styled by its class with plain CSS after the `noofpi-ui` import. The component styles live in `@layer components`, so your unlayered CSS overrides them without `!important`.

- `.n-calendar`
- `.n-calendar-header`
- `.n-calendar-nav`
- `.n-calendar-title`
- `.n-calendar-grid`
- `.n-calendar-weekday`
- `.n-calendar-cell`
- `.n-calendar-day`

The state is exposed as attributes, so you can style it without extra classes.

| Attribute | Values |
| --- | --- |
| `data-size` | `sm` `md-lg` `lg` |
| `data-disabled` | Present when set. |
| `data-in-range` | Present when set. |
| `data-range-start` | Present when set. |
| `data-range-end` | Present when set. |
| `data-selected` | Present when set. |
| `data-today` | Present when set. |
| `data-outside` | Present when set. |
| `data-glass` | On the month buttons: present with `glass`, `flat` without its shadow. |
