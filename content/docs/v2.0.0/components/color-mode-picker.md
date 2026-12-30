---
title: NColorModePicker
description: A button with a light, dark and system menu.
---

# NColorModePicker

A button that opens a menu with light, dark and system. Its icon shows the selected mode. The choice is saved and follows the system setting in `system` mode.

::component-example{name="color-mode-picker/basic"}
::

It sets a `.dark` class on `<html>`, so your CSS needs the class variant:

```css
@custom-variant dark (&:where(.dark, .dark *));
```

Set the `colorMode` option of the vite plugin so the saved mode is applied before first paint, see [Theming](/docs/theming#lightdark-mode-and-themes).

## Labels

::component-example{name="color-mode-picker/labels"}
::

## Button

The button uses the `variant` and `color` of the `button` of [NConfigProvider](/docs/config-provider#button-defaults), or `outline` and `neutral`. Other attributes go to the button.

## Keyboard

Opening the menu focuses the current mode. The arrow keys move between the options, `Home` and `End` go to the first and last, `Enter` or `Space` chooses one and `Esc` closes the menu.

## API

### Props

| Prop          | Type                   | Default      | Description                                     |
| ------------- | ---------------------- | ------------ | ----------------------------------------------- |
| `size`        | `sm` `md` `md-lg` `lg` | `md`         | The size of the button. Follows `button.size`, then the global default size. |
| `label`       | `string`               | `Color mode` | The accessible name of the button and the menu. |
| `lightLabel`  | `string`               | `Light`      | The light option.                               |
| `darkLabel`   | `string`               | `Dark`       | The dark option.                                |
| `systemLabel` | `string`               | `System`     | The system option.                              |

## CSS classes

- `.n-color-mode-picker`
- `.n-picker-trigger`
- `.n-picker-menu`
- `.n-picker-option`
- `.n-picker-label`
- `.n-picker-check`
