---
title: Config Provider
description: Set the default size of every component and the defaults of buttons, badges, headers and footers, for the whole app or for a part of it.
---

# Config Provider

Components with a `size` prop use `md` unless you pass another one. To get `sm` or `lg`
everywhere without repeating the prop, set a default size with `NConfigProvider`. It renders no
element of its own.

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

`button` sets the default `glass`, `glassShadow`, `glassLift`, `variant`, `color`, `shape` and `size` of the `NButton`s inside.
A button's own prop wins, including the ones other components set on their internal buttons.

::component-example{name="config-provider/button"}
::

## Badge defaults

`badge` sets the default `glass` and `glassShadow` of the `NBadge`s inside, including the badges of other components. A badge's own prop wins.

::component-example{name="config-provider/badge"}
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

`button.glass` and `button.glassShadow` apply to every control with the glass look, not only to buttons: `NSwitch`, `NRadioGroup`, `NCheckbox`, `NCheckboxGroup`, `NPagination`, `NAccessibility`, `NCarousel`, `NCalendar`, `NNumberInput`, the selected tab of `pill` `NTabs` and `NScrollToTop`. Badges are the exception, they follow `badge`. A component's own `glass` and `glassShadow` props win.

::component-example{name="config-provider/glass"}
::

Nested providers merge their `button` objects, and their `badge` objects, and the nearer one wins.
A nearer `size` also beats the button size of an outer provider.

## Hover sheen

`:glass-sheen="false"` turns off the hover sheen of every `glass` control inside, and keeps the
rest of the look.

::component-example{name="config-provider/glass-sheen"}
::

## Order

The size of a component comes from the first of these that is set:

1. Its own `size` prop.
2. The nearest `NConfigProvider` with a `size`.
3. The `defaultSize` of the vite plugin (deprecated).
4. `md`.

```vue
<NConfigProvider size="sm">
  <NButton label="Small" />
  <NButton label="Large" size="lg" />
</NConfigProvider>
```

An `NButton` also takes `button.size`, which wins over the `size` of the same provider. In the same way, `header.size` and `footer.size` win for `NHeader` and `NFooter`.

## Deprecated: `defaultSize`

The `defaultSize` option of the `noofpiUi()` vite plugin is deprecated and will be removed in
2.0.0. Replace it with `<NConfigProvider size="sm">` at the root of your app.

```ts
import { defineNoofpiConfig } from 'noofpi';
import { noofpiUi } from 'noofpi-ui/vite';

export default defineNoofpiConfig({
  tailwind: true,
  vite: { plugins: [noofpiUi()] } // was noofpiUi({ defaultSize: 'sm' })
});
```

## Which components

Every component with a `size` prop that is `sm`, `md` or `lg` (or a longer scale that includes
them) follows the default:

- Buttons: `NButton`, `NCheckButton`, `NCopyButton`, `NToggleGroup` and the button mode of `NCheckboxGroup` and `NRadioGroup`.
- Form controls: `NForm`, `NAuthForm`, `NInput`, `NFormField`, `NTextarea`, `NNumberInput`, `NPinInput`, `NTagsInput`, `NSelect`, `NCombobox`, `NDatePicker`, `NDateTimePicker`, `NColorPicker`, `NCalendar`, `NCheckbox`, `NCheckboxGroup`, `NRadioGroup`, `NSwitch`, `NSlider`, `NRating` and `NFileUpload`.
- Navigation and layout: `NHeader`, `NSidebar`, `NFooter`, `NMain`, `NDashboard`, `NInbox`, `NHeroPage`, `NSection`, `NMenu`, `NContextMenu`, `NCommandPalette`, `NTabs`, `NTree`, `NAccordion`, `NCollapsible`, `NBreadcrumb`, `NStepper`, `NPagination` and `NSeparator`.
- Display and feedback: `NAlert`, `NToast`, `NTooltip`, `NPopover`, `NDialog`, `NDrawer`, `NLoadingIndicator`, `NSkeleton`, `NBadge`, `NBrand`, `NChip`, `NAvatar`, `NUser`, `NCard`, `NStat`, `NProgress`, `NTable`, `NDataList`, `NTimeline`, `NEmptyState`, `NBanner`, `NPageHeader`, `NMarquee`, `NCarousel`, `NKanban`, `NChat`, `NFileExplorer`, `NFilterBar`, `NFieldArray`, `NInfiniteScroll` and `NAccessibility`.

`NIcon` takes the font size of its parent, so it follows the component it is in. `NBlobs` and `NShapes` are decorative and sized by their own props, and `NQRCode` has a `size` in pixels. `NScrollToTop`, `NCopyButton` and `NCheckButton` render an `NButton`, `NToaster` renders `NToast`s, and `NDrawer` renders an `NDialog`, so they follow the default through those.

## Limits

- The defaults are read once, when a component is created. Changing the `size`, `button`, `badge`, `header`, `footer` or `glassSheen` of a provider later does not change the components already on the page.
- The default size is one of `sm`, `md` or `lg`. `button.size` takes any `NButton` size.
- The vite option is applied at build time, so restart the dev server after changing it.

## API

### Props

| Prop         | Type             | Default | Description                                                                  |
| ------------ | ---------------- | ------- | ---------------------------------------------------------------------------- |
| `size`       | `sm` `md` `lg`   | `-`     | The default size of the components inside. Without it, the outer one is kept. |
| `button`     | `ButtonDefaults` | `-`     | The default `glass`, `glassShadow`, `glassLift`, `variant`, `color`, `shape` and `size` of the `NButton`s inside. `glass` and `glassShadow` apply to the other glass controls too, except badges. |
| `badge`      | `BadgeDefaults`  | `-`     | The default `glass` and `glassShadow` of the `NBadge`s inside.               |
| `header`     | `HeaderDefaults` | `-`     | The default props of the `NHeader`s inside, see [Header and footer defaults](#header-and-footer-defaults). |
| `footer`     | `FooterDefaults` | `-`     | The default props of the `NFooter`s inside, see [Header and footer defaults](#header-and-footer-defaults). |
| `glassSheen` | `boolean`        | `-`     | `false` removes the hover sheen of every `glass` control inside. Without it, the outer one is kept. |

### Slots

| Slot      | Description                          |
| --------- | ------------------------------------ |
| `default` | The components that get the defaults. |

### Vite plugin options

| Option        | Type           | Default | Description                                                             |
| ------------- | -------------- | ------- | ----------------------------------------------------------------------- |
| `defaultSize` | `sm` `md` `lg` | `md`    | Deprecated, removed in 2.0.0. The default size of every sized component. |
