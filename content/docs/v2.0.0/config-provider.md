---
title: Config Provider
description: Set the default size of every component, the glass look and the defaults of single components, for the whole app or for a part of it.
---

# Config Provider

Components with a `size` prop use `md` unless you pass another one. To get `sm`, `md-lg` or `lg`
everywhere without repeating the prop, set a default size with `NConfigProvider`. It renders no
element of its own.

`md-lg` is like `md`, but buttons, fields and rows are 40px high.

## For the whole app

Wrap the root of your app in it.

```vue
<template>
  <NConfigProvider size="sm">
    <!-- your app -->
  </NConfigProvider>
</template>
```

## For a part of the app

It can also wrap a layout, a page or a single form.

```vue
<template>
  <NConfigProvider size="sm">
    <NInput placeholder="Name" />
    <NSelect :items="items" />
    <NButton label="Save" />
  </NConfigProvider>
</template>
```

Providers can be nested. A provider without a `size` keeps the one of the provider around it.

## Button defaults

`button` sets the default `glass`, `glassShadow`, `glassSheen`, `glassLift`, `variant`, `color`, `shape` and `size` of the `NButton`s inside. It applies to buttons only.
A button's own prop wins, including the ones other components set on their internal buttons.

::component-example{name="config-provider/button"}
::

## Badge defaults

`badge` sets the default `variant`, `color`, `size`, `pill`, `glass`, `glassShadow` and `glassSheen` of the `NBadge`s inside, including the badges of other components. A badge's own prop wins.

::component-example{name="config-provider/badge"}
::

## Component defaults

These props set the defaults of one component:

| Prop            | Sets the default of                                                                           |
| --------------- | --------------------------------------------------------------------------------------------- |
| `switch`        | `size`, `color`, `glass` and `glassShadow` of `NSwitch`.                                       |
| `checkbox`      | `size`, `color`, `glass` and `glassShadow` of `NCheckbox`, also those of an `NCheckboxGroup`.  |
| `checkboxGroup` | `size`, `color`, `variant`, `checkedVariant` and the glass props of `NCheckboxGroup`.          |
| `radioGroup`    | `size`, `color`, `variant`, `checkedVariant` and the glass props of `NRadioGroup`.             |
| `pagination`    | `size`, `color` and the glass props of `NPagination`.                                          |
| `accessibility` | `size` and the glass props of `NAccessibility`.                                                |
| `carousel`      | `size`, `color` and the glass props of `NCarousel`.                                            |
| `calendar`      | `size`, `color` and the glass props of `NCalendar`, also the calendars of the date pickers.    |
| `numberInput`   | `size` and the glass props of `NNumberInput`.                                                  |
| `tabs`          | `size`, `color`, `variant`, `track` and the glass props of `NTabs`.                            |
| `scrollToTop`   | `variant`, `color`, `size`, `shape`, `glassLift` and the glass props of `NScrollToTop`.        |

The glass props are `glass`, `glassShadow` and `glassSheen`. A component's own prop wins.

::component-example{name="config-provider/components"}
::

## Header and footer defaults

`header` sets the default `size`, `shadow`, `sticky`, `border`, `container`, `iconSize`, `background`, `darkBackground`, `breakpoint`, `navAlign` and `linkAs` of the [NHeader](/docs/layout/header)s inside.

`footer` sets the default `size`, `sticky`, `fixed`, `border`, `container`, `brandAlign`, `copyrightAlign` and `linkAs` of the [NFooter](/docs/layout/footer)s inside.

A component's own prop wins. Content, such as the title, the links and the buttons, is set on the component.

::component-example{name="config-provider/header-footer"}
::

`linkAs` takes a link component, so it's set once for the header and the footer:

```vue
<script setup lang="ts">
import { NoofpiLink } from 'noofpi/runtime';
</script>

<template>
  <NConfigProvider
    :header="{ linkAs: NoofpiLink }"
    :footer="{ linkAs: NoofpiLink }"
  >
    <!-- your app -->
  </NConfigProvider>
</template>
```

Nested providers merge their `header` objects, and their `footer` objects, and the nearer one wins.
A nearer `size` also beats the header and footer size of an outer provider.

## Glass look

`glass` sets the glass look of every supported component inside: `NButton`, `NBadge`, `NSwitch`, `NRadioGroup`, `NCheckbox`, `NCheckboxGroup`, `NPagination`, `NAccessibility`, `NCarousel`, `NCalendar`, `NNumberInput`, the selected tab of `pill` `NTabs` and `NScrollToTop`.

| Field    | Default | Description                                  |
| -------- | ------- | -------------------------------------------- |
| `enable` | `false` | Turns the glass look on.                     |
| `shadow` | `true`  | The drop shadow and the glow of the look.    |
| `sheen`  | `true`  | The sweeping light on hover, where it exists. |

A component's own prop wins, then its config, such as `switch` or `button`, then `glass`.

::component-example{name="config-provider/glass"}
::

Nested providers merge their `glass` objects and the objects of each component, and the nearer one wins.
A nearer `size` or `glass` setting also beats what an outer provider set for a single component.

## Hover sheen

`:glass="{ sheen: false }"` turns off the hover sheen of every `glass` control inside, and keeps the
rest of the look.

::component-example{name="config-provider/glass-sheen"}
::

## Order

The size of a component comes from the first of these that is set:

1. Its own `size` prop.
2. The nearest `NConfigProvider` with a `size`.
3. `md`.

```vue
<NConfigProvider size="sm">
  <NButton label="Small" />
  <NButton label="Large" size="lg" />
</NConfigProvider>
```

A component's config with a `size`, such as `button.size` or `switch.size`, wins over the `size` of the same provider. In the same way, `header.size` and `footer.size` win for `NHeader` and `NFooter`.

## Upgrading from 1.x

2.0.0 has three breaking changes to the defaults.

`button` now applies to buttons only. To give the other controls the glass look, use `glass`:

```vue
<!-- 1.x -->
<NConfigProvider :button="{ glass: true, glassShadow: false }">

<!-- 2.0.0 -->
<NConfigProvider :glass="{ enable: true, shadow: false }">
```

The `glassSheen` prop of `NConfigProvider` is gone:

```vue
<!-- 1.x -->
<NConfigProvider :glass-sheen="false">

<!-- 2.0.0 -->
<NConfigProvider :glass="{ sheen: false }">
```

The `defaultSize` option of the `noofpiUi()` vite plugin is gone. Set the size at the root of your app:

```ts
noofpiUi({ defaultSize: 'sm' }) // 1.x
noofpiUi() // 2.0.0, with <NConfigProvider size="sm"> around the app
```

## Which components

Every component with a `size` prop that is `sm`, `md`, `md-lg` or `lg` (or a longer scale that includes
them) follows the default:

- Buttons: `NButton`, `NCheckButton`, `NCopyButton`, `NToggleGroup`, `NThemePicker`, `NColorModePicker` and the button mode of `NCheckboxGroup` and `NRadioGroup`.
- Form controls: `NForm`, `NAuthForm`, `NInput`, `NFormField`, `NTextarea`, `NNumberInput`, `NPhoneInput`, `NPinInput`, `NTagsInput`, `NSelect`, `NCombobox`, `NDatePicker`, `NDateTimePicker`, `NColorPicker`, `NCalendar`, `NCheckbox`, `NCheckboxGroup`, `NRadioGroup`, `NSwitch`, `NSlider`, `NRating` and `NFileUpload`.
- Navigation and layout: `NHeader`, `NSidebar`, `NFooter`, `NMain`, `NDashboard`, `NInbox`, `NHeroPage`, `NSection`, `NMenu`, `NContextMenu`, `NCommandPalette`, `NTabs`, `NTree`, `NAccordion`, `NCollapsible`, `NBreadcrumb`, `NStepper`, `NPagination` and `NSeparator`.
- Display and feedback: `NAlert`, `NToast`, `NTooltip`, `NPopover`, `NDialog`, `NDrawer`, `NLightbox`, `NLoadingIndicator`, `NSkeleton`, `NBadge`, `NBrand`, `NChip`, `NAvatar`, `NUser`, `NCard`, `NStat`, `NProgress`, `NTable`, `NDataList`, `NTimeline`, `NEmptyState`, `NBanner`, `NPageHeader`, `NMarquee`, `NCarousel`, `NKanban`, `NChat`, `NFileExplorer`, `NFilterBar`, `NFieldArray`, `NInfiniteScroll` and `NAccessibility`.

`NIcon` takes the font size of its parent, so it follows the component it is in. `NBlobs` and `NShapes` are decorative and sized by their own props, and `NQRCode` has a `size` in pixels. `NScrollToTop`, `NCopyButton` and `NCheckButton` render an `NButton`, `NToaster` renders `NToast`s, and `NDrawer` renders an `NDialog`, so they follow the default through those. An `NDashboard` with a `size` also passes it to the `NHeader` and `NSidebar` inside.

## Limits

- The defaults are read once, when a component is created. Changing the `size`, `glass`, `header`, `footer` or a component's defaults on a provider later does not change the components already on the page.
- The default size is one of `sm`, `md`, `md-lg` or `lg`. `button.size` takes any `NButton` size.

## API

### Props

| Prop            | Type                     | Default | Description                                                                  |
| --------------- | ------------------------ | ------- | ---------------------------------------------------------------------------- |
| `size`          | `sm` `md` `md-lg` `lg`   | `-`     | The default size of the components inside. Without it, the outer one is kept. |
| `glass`         | `GlassConfig`            | `-`     | `enable`, `shadow` and `sheen` of the glass look, see [Glass look](#glass-look). |
| `button`        | `ButtonDefaults`         | `-`     | The default `glass`, `glassShadow`, `glassSheen`, `glassLift`, `variant`, `color`, `shape` and `size` of the `NButton`s inside. |
| `badge`         | `BadgeDefaults`          | `-`     | The default `variant`, `color`, `size`, `pill`, `glass`, `glassShadow` and `glassSheen` of the `NBadge`s inside. |
| `switch`        | `SwitchDefaults`         | `-`     | See [Component defaults](#component-defaults).                               |
| `checkbox`      | `CheckboxDefaults`       | `-`     | See [Component defaults](#component-defaults).                               |
| `checkboxGroup` | `CheckboxGroupDefaults`  | `-`     | See [Component defaults](#component-defaults).                               |
| `radioGroup`    | `RadioGroupDefaults`     | `-`     | See [Component defaults](#component-defaults).                               |
| `pagination`    | `PaginationDefaults`     | `-`     | See [Component defaults](#component-defaults).                               |
| `accessibility` | `AccessibilityDefaults`  | `-`     | See [Component defaults](#component-defaults).                               |
| `carousel`      | `CarouselDefaults`       | `-`     | See [Component defaults](#component-defaults).                               |
| `calendar`      | `CalendarDefaults`       | `-`     | See [Component defaults](#component-defaults).                               |
| `numberInput`   | `NumberInputDefaults`    | `-`     | See [Component defaults](#component-defaults).                               |
| `tabs`          | `TabsDefaults`           | `-`     | See [Component defaults](#component-defaults).                               |
| `scrollToTop`   | `ScrollToTopDefaults`    | `-`     | See [Component defaults](#component-defaults).                               |
| `header`        | `HeaderDefaults`         | `-`     | The default props of the `NHeader`s inside, see [Header and footer defaults](#header-and-footer-defaults). |
| `footer`        | `FooterDefaults`         | `-`     | The default props of the `NFooter`s inside, see [Header and footer defaults](#header-and-footer-defaults). |

### GlassConfig

| Field    | Type      | Default | Description                                               |
| -------- | --------- | ------- | --------------------------------------------------------- |
| `enable` | `boolean` | `false` | The glass look.                                           |
| `shadow` | `boolean` | `true`  | The drop shadow and the glow of the glass look.           |
| `sheen`  | `boolean` | `true`  | The sweeping light on hover, where the effect exists.     |

### Slots

| Slot      | Description                          |
| --------- | ------------------------------------ |
| `default` | The components that get the defaults. |
