---
title: NDateTime
description: Formats a date and time in a locale-aware way, or as a relative time.
---

# NDateTime

A `<time>` element that formats a `value` for the reader's locale. `value` is a `Date`, a timestamp in milliseconds or a date string, and without a valid one it shows `empty`.

::component-example{name="date-time/basic"}
::

## Date strings

A date-time string without a zone, such as the SQLite `CURRENT_TIMESTAMP` value `2026-12-21 14:45:00`, is read as UTC. A string with a `Z` or an offset (`2026-12-21T14:45:00+02:00`), a date-only string, a timestamp and a `Date` are read as they are.

## Formats

`format` is `datetime` (the default), `date`, `time` or `relative`. `dateStyle` and `timeStyle` take `short`, `medium`, `long` or `full`, and default to `medium` and `short`. `locale` is a BCP 47 tag such as `he`, and `timeZone` an IANA zone such as `UTC`. Without them the locale and the zone of the browser are used.

## Relative time

`relative` shows "2 hours ago" or "in 2 days", with the exact date and time as a tooltip. It is kept current every `refresh` milliseconds (default `30000`, `0` stops the updates). `tooltip` turns the tooltip on or off for any format.

::component-example{name="date-time/relative"}
::

## Accessibility

It renders `<time datetime="...">` with the exact ISO value, so assistive technology and crawlers can read it whatever the displayed text is.

## API

### Props

| Prop        | Type                                | Default    | Description                                                                            |
| ----------- | ----------------------------------- | ---------- | -------------------------------------------------------------------------------------- |
| `value`     | `Date` `number` `string`            | `-`        | The date to show. A string without a zone is read as UTC. Nothing valid shows `empty`. |
| `format`    | `relative` `date` `time` `datetime` | `datetime` | How the date is shown.                                                                 |
| `locale`    | `string`                            | `-`        | A BCP 47 tag. Default: the locale of the browser.                                      |
| `dateStyle` | `short` `medium` `long` `full`      | `medium`   | Length of the date, for `date` and `datetime`.                                         |
| `timeStyle` | `short` `medium` `long` `full`      | `short`    | Length of the time, for `time` and `datetime`.                                         |
| `timeZone`  | `string`                            | `-`        | An IANA zone. Default: the zone of the browser.                                        |
| `tooltip`   | `boolean`                           | `-`        | Shows the exact date and time in a tooltip. Default: `true` for `relative`.            |
| `empty`     | `string`                            | `—`        | Shown when there is no valid value.                                                    |
| `refresh`   | `number`                            | `30000`    | Milliseconds between updates of a `relative` time. `0` stops them.                     |

## CSS classes

Every part can be styled by its class with plain CSS after the `noofpi-ui` import. The component styles live in `@layer components`, so your unlayered CSS overrides them without `!important`.

- `.n-date-time`
