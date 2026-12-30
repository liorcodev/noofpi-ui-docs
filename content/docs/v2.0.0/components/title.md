---
title: NTitle
description: A compact title with an icon and a description, for a card or a section.
---

# NTitle

A small title for a card or a section: an icon, a heading and an optional description. Unlike [NLabel](/docs/components/label) it is a heading, and unlike `NSection` and `NPageHeader` it is small enough to sit inside a card.

::component-example{name="title/basic"}
::

## Variants

`variant` is `plain` (the default, the icon alone), `soft`, `solid` or `outline`. The last three put the icon in a tile. `soft` is the same tile as the icon of `NStat` and `NDataList`, so a title in a card matches them.

::component-example{name="title/variants"}
::

## Sizes

`size` scales the text and the icon. `tileSize` is the width and height of the tile of `soft`, `solid` and `outline`: `md` (the default) is 2.25rem and `lg` is 2.5rem, the size of the `NDataList` icon. It has no effect on `plain`.

::component-example{name="title/sizes"}
::

## Heading size

`headingSize` sets the font size of the heading without changing the description, with a CSS length such as `"1.5rem"` or `"24px"`. A plain icon keeps its size and stays aligned with the heading. Don't use `em` or `%`, which misalign the icon.

::component-example{name="title/heading-size"}
::

## Description size

`descriptionSize` sets the font size of the description without changing the heading, with a CSS length such as `"1rem"` or `"16px"`.

::component-example{name="title/description-size"}
::

## Colors

`color` sets the color of the icon and its tile.

::component-example{name="title/colors"}
::

## API

### Props

| Prop          | Type                                                               | Default   | Description                                                 |
| ------------- | ------------------------------------------------------------------ | --------- | ----------------------------------------------------------- |
| `title`       | `string`                                                           | `-`       | The heading.                                                |
| `description` | `string`                                                           | `-`       | The muted text under the title.                             |
| `icon`        | `string` `Component`                                               | `-`       | An Iconify class, another class, or a component.            |
| `color`       | `primary` `secondary` `neutral` `success` `info` `warning` `error` | `primary` | The color of the icon and its tile.                         |
| `variant`     | `plain` `soft` `solid` `outline`                                   | `plain`   | `plain` is the icon alone, the others put it in a tile.     |
| `size`        | `sm` `md` `md-lg` `lg`                                                     | `md`      | The size of the text and the icon.                          |
| `tileSize`    | `md` `lg`                                                          | `md`      | The size of the icon tile: `md` is 2.25rem, `lg` is 2.5rem. |
| `headingAs`   | `string`                                                           | `h3`      | The element of the title.                                   |
| `headingSize` | `string`                                                           | `-`       | The font size of the heading only. Without it, `size` sets it. |
| `descriptionSize` | `string`                                                       | `-`       | The font size of the description only. Without it, `size` sets it. |
| `as`          | `string` `Component`                                               | `div`     | The element or component to render.                         |

### Slots

| Slot          | Description                 |
| ------------- | --------------------------- |
| `default`     | Replaces the `title`.       |
| `icon`        | Replaces the icon and tile. |
| `description` | Replaces the `description`. |

## Theming

Override the tokens on a title, or on a wrapper, after the `noofpi-ui` import.

```css
.title-compact {
  --n-title-fs-md: 0.9375rem;
  --n-title-tile-md: 2rem;
}
```

| Variable            | Description                                                 |
| ------------------- | ----------------------------------------------------------- |
| `--n-title-fs-sm`   | The font size of the `sm` size. The default is `0.9375rem`. |
| `--n-title-fs-md`   | The font size of the `md` size. The default is `1rem`.      |
| `--n-title-fs-lg`   | The font size of the `lg` size. The default is `1.25rem`.   |
| `--n-title-tile-md` | The tile size of `tileSize="md"`. The default is `2.25rem`. |
| `--n-title-tile-lg` | The tile size of `tileSize="lg"`. The default is `2.5rem`.  |

## CSS classes

Besides the variables, every part can be styled by its class with plain CSS after the `noofpi-ui` import. The component styles live in `@layer components`, so your unlayered CSS overrides them without `!important`.

- `.n-title`
- `.n-title-icon`
- `.n-title-text`
- `.n-title-heading`
- `.n-title-description`

The state is exposed as attributes, so you can style it without extra classes.

| Attribute      | Values                                                             |
| -------------- | ------------------------------------------------------------------ |
| `data-size`    | `sm` `md` `md-lg` `lg`                                                     |
| `data-variant` | `plain` `soft` `solid` `outline`                                   |
| `data-tile`    | `md` `lg`                                                          |
| `data-color`   | `primary` `neutral` `success` `secondary` `info` `warning` `error` |
