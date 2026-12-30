---
title: NChart
description: Line, area, bar, donut, pie and sparkline charts drawn in SVG.
---

# NChart

A chart drawn in SVG, with no extra dependency. `data` is one object for every point, bar or slice, `x` is the key of its label and `series` lists the values to draw. It fills the width of its container.

::component-example{name="chart/basic"}
::

## Area

`type="area"` fills under the lines. `stacked` piles the series on top of each other, and `curve` smooths the lines without overshooting the values.

::component-example{name="chart/area"}
::

## Bar

`type="bar"` puts the series side by side, or on top of each other with `stacked`. Each series takes the next theme color unless it sets `color`, a theme color name or any CSS color.

::component-example{name="chart/bar"}
::

## Donut and pie

`pie` and `donut` use the first series, with one theme color for each row. The `center` slot fills the hole of a donut and gets the `total` of the visible slices. Values of zero or less have no slice.

::component-example{name="chart/pie"}
::

## Sparkline

A `sparkline` is a small line that fills its height with its values, without axes or a legend, to sit next to a number.

::component-example{name="chart/sparkline"}
::

## Formatting and gaps

`formatX` returns the text of a label and `formatY` the text of a value, on the axis and in the tooltip. Negative values work, and a missing value (`null`, `undefined` or text that is not a number) leaves a gap.

::component-example{name="chart/format"}
::

## Loading and empty

`loading` shows a skeleton. Without any values to draw, the chart shows `emptyText`.

::component-example{name="chart/states"}
::

## Behavior

Hovering or tapping the chart shows a tooltip with the values at that point, and `:tooltip="false"` turns it off. The legend shows for `pie`, `donut` and more than one series, and `legend` forces it on or off. Its buttons hide and show a series, or a slice.

## Accessibility

The chart is a figure named by `label`, and the drawing is hidden from screen readers. They read a table with the same values instead, formatted by `formatX` and `formatY`.

## API

### Props

| Prop        | Type                                                  | Default     | Description                                                                                   |
| ----------- | ----------------------------------------------------- | ----------- | --------------------------------------------------------------------------------------------- |
| `type`      | `line` `area` `bar` `donut` `pie` `sparkline`         | `line`      | The kind of chart.                                                                            |
| `data`      | `object[]`                                            | `[]`        | One object for every point, bar or slice.                                                     |
| `x`         | `string`                                              | -           | The key of the label of a row. Without it, the label is its position, from 1.                 |
| `series`    | `ChartSeries[]`                                       | `[]`        | The values to draw. `pie` and `donut` use the first one.                                      |
| `stacked`   | `boolean`                                             | `false`     | Puts the series of a `bar` or `area` chart on top of each other.                              |
| `curve`     | `boolean`                                             | `false`     | Smooth lines, for `line`, `area` and `sparkline`.                                             |
| `height`    | `number`                                              | by `size`   | The height in pixels, without the legend: `200`, `260` or `320`, and `40` for a `sparkline`.  |
| `size`      | `sm` `md` `md-lg` `lg`                                        | `md`        | The text size and the default height. Follows the global default size.                        |
| `legend`    | `boolean`                                             | automatic   | Shown for `pie`, `donut` and more than one series. A `sparkline` has none.                    |
| `tooltip`   | `boolean`                                             | `true`      | Shows the values on hover or tap.                                                             |
| `grid`      | `boolean`                                             | `true`      | Horizontal lines at the value ticks.                                                          |
| `formatX`   | `(value: unknown, row: object) => string`             | as text     | The text of a label.                                                                          |
| `formatY`   | `(value: number) => string`                           | `en-US`     | The text of a value. By default a number with up to two decimals.                             |
| `loading`   | `boolean`                                             | `false`     | Shows a skeleton instead of the chart.                                                        |
| `emptyText` | `string`                                              | `No data`   | The text without any values.                                                                  |
| `label`     | `string`                                              | `Chart`     | The accessible name.                                                                          |

### ChartSeries

| Field   | Type     | Default        | Description                                                        |
| ------- | -------- | -------------- | ------------------------------------------------------------------ |
| `key`   | `string` | required       | The key of the value in every row.                                 |
| `label` | `string` | `key`          | The name in the legend and the tooltip.                            |
| `color` | `string` | theme in turn  | A theme color such as `primary` or `success`, or any CSS color.    |

### Slots

| Slot     | Props   | Description                                  |
| -------- | ------- | -------------------------------------------- |
| `center` | `total` | Content in the hole of a `donut`.            |

## Theming

Override the tokens after the `noofpi-ui` import.

```css
:root {
  --n-chart-grid: var(--ui-neutral-300);
}
```

| Variable                                                         | Description                                           |
| ---------------------------------------------------------------- | ----------------------------------------------------- |
| `--n-chart-fs-sm` `--n-chart-fs` `--n-chart-fs-lg`               | The font size of the `sm`, `md` and `lg` sizes.       |
| `--n-chart-axis`                                                 | The color of the axis labels and the empty text.      |
| `--n-chart-grid`                                                 | The color of the grid lines.                          |
| `--n-chart-band`                                                 | The highlight behind the hovered bars.                |
| `--n-chart-gap`                                                  | The line between slices and around the hovered point. |
| `--n-chart-tooltip-bg` `--n-chart-tooltip-fg` `--n-chart-tooltip-border` | The colors of the tooltip.                    |

## CSS classes

Besides the variables, every part can be styled by its class with plain CSS after the `noofpi-ui` import. The component styles live in `@layer components`, so your unlayered CSS overrides them without `!important`.

- `.n-chart`
- `.n-chart-color`
- `.n-chart-skeleton`
- `.n-chart-empty`
- `.n-chart-plot`
- `.n-chart-round`
- `.n-chart-svg`
- `.n-chart-grid`
- `.n-chart-zero`
- `.n-chart-guide`
- `.n-chart-band`
- `.n-chart-series`
- `.n-chart-bar`
- `.n-chart-area`
- `.n-chart-line`
- `.n-chart-point`
- `.n-chart-point-active`
- `.n-chart-slice`
- `.n-chart-center`
- `.n-chart-x-label`
- `.n-chart-y-label`
- `.n-chart-tooltip`
- `.n-chart-tooltip-title`
- `.n-chart-tooltip-item`
- `.n-chart-tooltip-value`
- `.n-chart-dot`
- `.n-chart-legend`
- `.n-chart-legend-item`
- `.n-chart-data`

The state is exposed as attributes, so you can style it without extra classes.

| Attribute      | Values                                                         |
| -------------- | -------------------------------------------------------------- |
| `data-type`    | `line` `area` `bar` `donut` `pie` `sparkline`                  |
| `data-size`    | `sm` `md` `md-lg` `lg`                                                 |
| `data-dimmed`  | On the slices that are not hovered.                            |
| `data-side`    | `left` `right` `above`, the side of the tooltip.               |
