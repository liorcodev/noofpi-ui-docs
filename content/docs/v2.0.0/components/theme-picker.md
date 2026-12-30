---
title: NThemePicker
description: A button with a menu of the themes of your Color Theme Studio theme.js.
---

# NThemePicker

A button that opens a menu of the themes of the `theme.js` exported by Color Theme Studio. The chosen theme is saved by `theme.js` itself.

::component-example{name="theme-picker/basic"}
::

It needs the `themeJs` of the `colorMode` option, see [Theming](/docs/theming#lightdark-mode-and-themes). Without themes it logs an error and the menu is empty. The examples on this page use a stand-in for `theme.js` with four demo themes, which change the colors of this site until you reload.

```ts [noofpi.config.ts]
noofpiUi({
  colorMode: { themeJs: "app/assets/theme.js" }
});
```

## List

The menu shows preview cards, two in a row. `menuStyle="list"` shows one column of color circles with the theme names instead. A theme with a secondary color gets a circle of both.

::component-example{name="theme-picker/list"}
::

## Dimensions

`circleSize` sets the color circle of the list. `cardWidth` is the smallest width of a preview card and `swatchHeight` the height of its color block. Each takes any CSS length.

::component-example{name="theme-picker/cards"}
::

## Button

The button uses the `variant` and `color` of the `button` of [NConfigProvider](/docs/config-provider#button-defaults), or `outline` and `neutral`. Other attributes go to the button.

## Keyboard

Opening the menu focuses the current theme. The arrow keys move between the themes, `Home` and `End` go to the first and last, `Enter` or `Space` chooses one and `Esc` closes the menu.

## API

### Props

| Prop           | Type                   | Default     | Description                                                   |
| -------------- | ---------------------- | ----------- | ------------------------------------------------------------- |
| `size`         | `sm` `md` `md-lg` `lg` | `md`        | The size of the button. Follows `button.size`, then the global default size. |
| `label`        | `string`               | `Theme`     | The accessible name of the button and the menu.               |
| `menuStyle`    | `cards` `list`         | `cards`     | Preview cards, or color circles with the names.               |
| `circleSize`   | `string`               | `1.25rem`   | The color circle of the `list` menu.                          |
| `cardWidth`    | `string`               | `7rem`      | The smallest width of a preview card.                         |
| `swatchHeight` | `string`               | `1.75rem`   | The height of the color block of a preview card.              |

## Theming

| Variable              | Description                                      |
| --------------------- | ------------------------------------------------ |
| `--n-picker-dot-size` | Color circle of the list. Default `1.25rem`.     |
| `--n-picker-card-w`   | Smallest width of a card. Default `7rem`.        |
| `--n-picker-swatch-h` | Height of a card's color block. Default `1.75rem`. |

## CSS classes

- `.n-theme-picker`
- `.n-picker-trigger`
- `.n-picker-menu`
- `.n-picker-option`
- `.n-picker-label`
- `.n-picker-check`
- `.n-picker-swatches`
- `.n-picker-swatch`
- `.n-picker-dot`
