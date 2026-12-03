---
title: Config Provider
description: Set the default size of every component, for the whole app or for a part of it.
---

# Config Provider

Components with a `size` prop use `md` unless you pass another one. To get `sm` or `lg`
everywhere without repeating the prop, set a default size. There are two ways, and they can be
combined.

## For the whole app

Pass `defaultSize` to the `noofpiUi()` vite plugin in `noofpi.config.ts`.

```ts
import { defineNoofpiConfig } from 'noofpi';
import { noofpiUi } from 'noofpi-ui/vite';

export default defineNoofpiConfig({
  tailwind: true,
  vite: { plugins: [noofpiUi({ defaultSize: 'sm' })] }
});
```

## For a part of the app

`NConfigProvider` sets the default size of the components inside it. It renders no element of its
own, so it can wrap a layout, a page or a single form.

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

## Order

The size of a component comes from the first of these that is set:

1. Its own `size` prop.
2. The nearest `NConfigProvider` with a `size`.
3. The `defaultSize` of the vite plugin.
4. `md`.

```vue
<NConfigProvider size="sm">
  <NButton label="Small" />
  <NButton label="Large" size="lg" />
</NConfigProvider>
```

## Which components

Every component with a `size` prop that is `sm`, `md` or `lg` (or a longer scale that includes
them) follows the default:

- Buttons: `NButton`, `NCheckButton`, `NCopyButton`, `NToggleGroup` and the button mode of `NCheckboxGroup` and `NRadioGroup`.
- Form controls: `NInput`, `NTextarea`, `NNumberInput`, `NPinInput`, `NTagsInput`, `NSelect`, `NCombobox`, `NDatePicker`, `NDateTimePicker`, `NColorPicker`, `NCalendar`, `NCheckbox`, `NCheckboxGroup`, `NRadioGroup`, `NSwitch`, `NSlider`, `NRating` and `NFileUpload`.
- Navigation: `NMenu`, `NContextMenu`, `NTabs`, `NTree`, `NAccordion`, `NBreadcrumb`, `NStepper` and `NPagination`.
- Display: `NAlert`, `NBadge`, `NChip`, `NAvatar`, `NUser`, `NProgress`, `NTable`, `NDataList`, `NTimeline`, `NEmptyState`, `NBanner`, `NPageHeader`, `NMarquee`, `NKanban`, `NFieldArray` and `NDialog`.

`NQRCode` is not included: its `size` is a number of pixels.

## Limits

- The default is read once, when a component is created. Changing the `size` of a provider later does not resize the components already on the page.
- The default is one of `sm`, `md` or `lg`.
- The vite option is applied at build time, so restart the dev server after changing it.

## API

### Props

| Prop   | Type           | Default | Description                                                              |
| ------ | -------------- | ------- | ------------------------------------------------------------------------ |
| `size` | `sm` `md` `lg` | `-`     | The default size of the components inside. Without it, the outer one is kept. |

### Slots

| Slot      | Description                           |
| --------- | ------------------------------------- |
| `default` | The components that get the default size. |

### Vite plugin options

| Option        | Type           | Default | Description                                  |
| ------------- | -------------- | ------- | -------------------------------------------- |
| `defaultSize` | `sm` `md` `lg` | `md`    | The default size of every sized component.   |
