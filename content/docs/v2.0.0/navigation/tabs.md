---
title: NTabs
description: Accessible tabs and panels.
---

# NTabs

Tabs and their panels. `v-model` is the `value` of the selected tab, and the first enabled tab is
selected by default.

::component-example{name="tabs/basic"}
::

Each panel is the slot named after the `value` of its tab. Tabs without such a slot use the `panel`
slot, which gets `{ item }`. Only the selected panel is rendered.

## Variants

`line` underlines the selected tab. `pill` highlights it on a filled track. Both take the `color`:
`line` colors the underline and the label, `pill` fills the selected pill with it.

::component-example{name="tabs/variants"}
::

## Pill track

The `pill` tabs sit on a gray track. `track` changes it: `filled` is the gray track, `outline` is a border with a transparent background, like a bordered [NToggleGroup](/docs/forms/toggle-group), and `none` removes the track so only the selected pill shows. `--n-tabs-pill-outline-bg` sets a background for `outline`, for example white.

::component-example{name="tabs/track"}
::

## Glass

`glass` gives the selected tab of the `pill` variant a glass look, and `glassShadow` set to `false` removes its shadow. The `line` variant is not affected. Set them for many controls with `glass` of [NConfigProvider](/docs/config-provider#glass-look), or for all tabs with its `tabs` prop, which also sets their `size`, `color`, `variant` and `track`.

::component-example{name="tabs/glass"}
::

## Badges

A tab can show a `badge` after its label, such as a count. `badgeColor` sets its color and is `neutral` by default. The badge of the selected `pill` tab follows the colors of the pill.

::component-example{name="tabs/badge"}
::

## Orientation

`orientation="vertical"` stacks the tabs next to their panel. Arrow keys switch to up and down.

::component-example{name="tabs/vertical"}
::

## Icons and disabled tabs

A tab can have an `icon`, an Iconify class or a component. See [Icons](/docs/icons). A tab with
`disabled` can't be selected or focused.

::component-example{name="tabs/icons"}
::

## Label slot

The `label` slot replaces the content of a tab and gets `{ item, selected }`.

::component-example{name="tabs/label-slot"}
::

## Activation

With `automatic`, a tab is selected as soon as arrow keys focus it. With `manual`, focus moves first
and `Enter` or `Space` selects. Try both with the keyboard.

::component-example{name="tabs/activation"}
::

## Keep alive

Panels unmount when they are not selected. `keepAlive` keeps the panels of visited tabs mounted and
hidden, which preserves their state.

::component-example{name="tabs/keep-alive"}
::

## Sizes

`size` is `sm`, `md`, `md-lg` or `lg`, and `md` is the default. It sets the height and the font size of the tabs, which are `1.75rem`, `2.25rem`, `2.5rem` and `2.75rem` high like the rows of [NMenu](/docs/navigation/menu#sizes).

```vue
<NTabs :items="items" size="sm" />
<NTabs :items="items" size="lg" />
```

Without a `size` the tabs follow the [global default size](/docs/config-provider).

## Accessibility

The tabs follow the WAI-ARIA tabs pattern. One tab is in the tab order, and the arrow keys (left and
right, or up and down when vertical, mirrored in RTL), `Home` and `End` move between enabled tabs.
Give the list a `label` as its accessible name.

## API

### Props

| Prop          | Type                                                               | Default      | Description                                                                                                |
| ------------- | ------------------------------------------------------------------ | ------------ | ---------------------------------------------------------------------------------------------------------- |
| `items`       | `TabItem[]`                                                        | -            | The tabs. Required.                                                                                        |
| `modelValue`  | `string` `number`                                                  | -            | The `value` of the selected tab, bound with `v-model`. Without a match, the first enabled tab is selected. |
| `orientation` | `horizontal` `vertical`                                            | `horizontal` | The direction of the tab list.                                                                             |
| `variant`     | `line` `pill`                                                      | `line`       | The visual style.                                                                                          |
| `track`       | `filled` `outline` `none`                                          | `filled`     | The background behind the `pill` tabs: the gray track, a border, or nothing.                               |
| `size`        | `sm` `md` `md-lg` `lg`                                                     | `md`         | The size of the tabs. Follows the global default size.                                                     |
| `activation`  | `automatic` `manual`                                               | `automatic`  | Whether arrow keys select a tab as they focus it, or wait for `Enter` or `Space`.                          |
| `keepAlive`   | `boolean`                                                          | `false`      | Keeps the panels of visited tabs mounted and hidden instead of unmounting them.                            |
| `label`       | `string`                                                           | -            | The accessible name of the tab list.                                                                       |
| `color`       | `primary` `secondary` `neutral` `success` `info` `warning` `error` | `primary`    | The color of the selected tab.                                                                             |
| `glass`       | `boolean`                                                          | `false`      | The glass look of the selected `pill` tab.                                                                 |
| `glassShadow` | `boolean`                                                          | `true`       | `false` removes the shadow of the glass look.                                                              |
| `glassSheen`  | `boolean`                                                          | `true`       | `false` removes the hover sheen of the glass look.                                                         |

### TabItem

| Field      | Type                 | Default | Description                                                             |
| ---------- | -------------------- | ------- | ----------------------------------------------------------------------- |
| `label`    | `string`             | -       | The text of the tab.                                                    |
| `value`    | `string` `number`    | -       | Identifies the tab: the `v-model` value and the name of its panel slot. |
| `icon`     | `string` `Component` | -       | Leading icon: an Iconify class, another class, or a component.          |
| `badge`    | `string` `number`    | -       | A count or short text shown after the label.                            |
| `badgeColor` | `primary` `secondary` `neutral` `success` `info` `warning` `error` | `neutral` | The color of the badge.                              |
| `disabled` | `boolean`            | `false` | Prevents the tab from being selected.                                   |

### Slots

| Slot      | Description                                                                      |
| --------- | -------------------------------------------------------------------------------- |
| `label`   | Replaces the content of a tab. Gets `{ item, selected }`.                        |
| `panel`   | The panel of every tab without a slot named after its `value`. Gets `{ item }`.  |
| `{value}` | The panel of the tab with that `value`, for example `#account`. Gets `{ item }`. |

### Events

| Event               | Payload           | Description                     |
| ------------------- | ----------------- | ------------------------------- |
| `update:modelValue` | `string` `number` | Emitted when a tab is selected. |

## Theming

Override the tokens after the `noofpi-ui` import.

```css
:root {
  --n-tabs-gap: 1.5rem;
}
```

| Variable                  | Description                                                                             |
| ------------------------- | --------------------------------------------------------------------------------------- |
| `--n-tabs-gap`            | Gap between the tabs and the panel. Default `1rem`.                                     |
| `--n-tabs-fs`             | Font size of a tab. Default `--n-item-fs` (`0.875rem`).                                 |
| `--n-tabs-h`              | Minimum height of a tab. Default `--n-item-h` (`2.25rem`).                              |
| `--n-tabs-px`             | Horizontal padding of a tab. Default `0.875rem`.                                        |
| `--n-tabs-fs-sm` `--n-tabs-fs-lg` | Font size for `sm` and `lg`. Default `0.8125rem` and `1rem`.                    |
| `--n-tabs-h-sm` `--n-tabs-h-lg` | Minimum height for `sm` and `lg`. Default `1.75rem` and `2.75rem`.                |
| `--n-tabs-h-md-lg` | Minimum height for `md-lg`. Default `2.5rem`.                                  |
| `--n-tabs-px-sm` `--n-tabs-px-lg` | Horizontal padding for `sm` and `lg`. Default `0.625rem` and `1.125rem`.        |
| `--n-tabs-border`         | Color of the line under the tabs. Default `--ui-neutral-200`, dark `--ui-neutral-800`.  |
| `--n-tabs-fg`             | Text color of unselected tabs. Default `--ui-neutral-500`, dark `--ui-neutral-400`.     |
| `--n-tabs-fg-active`      | Text color of the selected tab. Default `--ui-neutral-900`, dark `--ui-neutral-50`.     |
| `--n-tabs-pill-bg`        | Track color of the `pill` variant. Default `--ui-neutral-100`, dark `--ui-neutral-800`. |
| `--n-tabs-pill-outline-bg` | Background of the track with `track="outline"`. Default `transparent`.                  |
| `--n-tabs-pill-active-bg` | Background of the selected pill. Defaults to the 500 shade of `color`.                  |
| `--n-tabs-pill-active-fg` | Text color of the selected pill. Default `#fff`.                                        |

## CSS classes

Besides the variables, every part can be styled by its class with plain CSS after the `noofpi-ui` import. The component styles live in `@layer components`, so your unlayered CSS overrides them without `!important`.

- `.n-tabs`
- `.n-tabs-list`
- `.n-tabs-tab`
- `.n-tabs-icon`
- `.n-tabs-badge`
- `.n-tabs-panel`

The state is exposed as attributes, so you can style it without extra classes.

| Attribute | Values |
| --- | --- |
| `data-size` | `sm` `md-lg` `lg` |
| `data-orientation` | `vertical` `horizontal` |
| `data-variant` | `line` `pill` |
| `data-track` | `filled` `outline` `none` |
| `data-selected` | Present when set. |
| `data-glass` | On the selected `pill` tab: present with `glass`, `flat` without its shadow, `no-sheen` without its sheen. |
