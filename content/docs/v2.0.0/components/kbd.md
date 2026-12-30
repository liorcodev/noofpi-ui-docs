---
title: NKbd
description: A keyboard shortcut, shown with the keys of the user's platform.
---

# NKbd

Shows a keyboard shortcut. `keys` is a string such as `"mod+k"` or an array. `mod` is `⌘` on Apple platforms and `Ctrl` elsewhere, so one shortcut reads right on every platform.

::component-example{name="kbd/basic"}
::

## Keys

Use an array for the `+` key itself. Known names (`mod`, `cmd`, `ctrl`, `alt`, `option`, `shift`, `enter`, `esc`, `backspace`, `delete`, `tab`, `space`, `up`, `down`, `left` and `right`) are drawn with their symbol, and any other key as it is. Without `keys`, the default slot is a single key.

## Platform and size

The platform is detected after mount, so the server and the first render agree. `mac` forces the Apple symbols on or off. `size` is `sm`, `md`, `md-lg` or `lg`.

::component-example{name="kbd/platform"}
::

## Accessibility

The keys are hidden from screen readers, and a visually hidden text with the key names is read instead, such as "Command + K".

## API

### Props

| Prop   | Type                  | Default | Description                                                                |
| ------ | --------------------- | ------- | -------------------------------------------------------------------------- |
| `keys` | `string` `string[]`   | `-`     | The keys of a shortcut, as an array or joined with `+`.                    |
| `size` | `sm` `md` `md-lg` `lg`        | `md`    | The size.                                                                  |
| `mac`  | `boolean`             | `-`     | Draws the Apple symbols and turns `mod` into `⌘`. Default: detected.       |

### Slots

| Slot      | Description                                      |
| --------- | ------------------------------------------------ |
| `default` | A single key, used when there are no `keys`.     |

## Theming

Size and color tokens are CSS variables. Override them after the `noofpi-ui` import.

```css
:root {
  --n-kbd-h-md: 1.75rem;
}
```

| Variable                          | Description                                  |
| --------------------------------- | -------------------------------------------- |
| `--n-kbd-h-{size}`                | Height and minimum width. `md` is `1.375rem`. |
| `--n-kbd-fs-{size}`               | Font size. `md` is `0.75rem`.                |
| `--n-kbd-bg` `--n-kbd-fg`         | Background and text color of a key.          |
| `--n-kbd-border` `--n-kbd-edge`   | Border color and the color of its lower edge. |

`{size}` is one of `sm` `md` `md-lg` `lg`.

## CSS classes

Every part can be styled by its class with plain CSS after the `noofpi-ui` import. The component styles live in `@layer components`, so your unlayered CSS overrides them without `!important`.

- `.n-kbd`
- `.n-kbd-key`
- `.n-kbd-label`

The state is exposed as an attribute, so you can style it without extra classes.

| Attribute   | Values           |
| ----------- | ---------------- |
| `data-size` | `sm` `md` `md-lg` `lg`   |
