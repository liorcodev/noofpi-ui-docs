---
title: NSection
description: A block of a page with a header, content and a footer.
---

# NSection

A block of a page: a header with an icon, eyebrow, title and description, the content below it, and an optional footer. It complements [NHeroPage](/docs/layout/hero-page), which is for the top of the page, with the sections that follow.

::component-example{name="section/basic"}
::

## Actions and alignment

The `actions` slot puts buttons or links under the description, and `footer` sits below the content. `align` is `center` by default. `start` follows the writing direction, so it mirrors in right-to-left pages.

::component-example{name="section/actions"}
::

## Sizes and color

`size` is `sm`, `md`, `md-lg` or `lg`, and `md` is the default. It sets the text sizes and the size of the icon tile. `color` tints the icon tile and the eyebrow with a theme color name or any CSS color.

::component-example{name="section/sizes"}
::

## Slots

Use the `icon`, `eyebrow`, `title` and `description` slots for content beyond plain text.

::component-example{name="section/slots"}
::

## API

### Props

| Prop          | Type                    | Default   | Description                                                                              |
| ------------- | ----------------------- | --------- | ---------------------------------------------------------------------------------------- |
| `title`       | `string`                | `-`       | The heading.                                                                             |
| `description` | `string`                | `-`       | The text under the title.                                                                |
| `eyebrow`     | `string`                | `-`       | The small uppercase text above the title.                                                |
| `icon`        | `string` `Component`    | `-`       | An icon in a tinted tile above the eyebrow: an Iconify class, another class, or a component. |
| `color`       | `string`                | `primary` | The color of the icon tile and the eyebrow: a theme color name or any CSS color.         |
| `align`       | `center` `start`        | `center`  | Centers the header, or aligns it to the start of the writing direction.                  |
| `size`        | `sm` `md` `md-lg` `lg`          | `md`      | The size of the texts and the icon. Follows the global default size.                     |
| `headingAs`   | `string`                | `h2`      | The element of the title.                                                                |
| `as`          | `string` `Component`    | `section` | The element or component to render.                                                      |

### Slots

| Slot          | Description                                                 |
| ------------- | ----------------------------------------------------------- |
| `default`     | The content of the section, below the header.               |
| `icon`        | Replaces the `icon`.                                        |
| `eyebrow`     | Replaces the `eyebrow`.                                     |
| `title`       | Replaces the `title`.                                       |
| `description` | Replaces the `description`.                                 |
| `actions`     | Buttons or links under the description.                     |
| `footer`      | Below the content, such as a "View all" link.               |

The list of values is exported as `SECTION_ALIGNS`.

## Theming

Override the tokens on a section, or on a wrapper, after the `noofpi-ui` import.

```css
.pricing {
  --n-section-gap: 4rem;
  --n-section-desc: var(--ui-neutral-600);
}
```

| Variable                | Description                                                                                         |
| ----------------------- | --------------------------------------------------------------------------------------------------- |
| `--n-section-gap`       | The gap between the header, the content and the footer. The default is `2.5rem` (`1.75rem` for `sm`, `3.5rem` for `lg`). |
| `--n-section-color`     | The color of the icon tile and the eyebrow. Set from `color`.                                       |
| `--n-section-desc`      | The color of the description. The default is `--ui-neutral-500`, or `--ui-neutral-400` in dark mode. |
| `--n-section-eyebrow-fs` `--n-section-title-fs` `--n-section-desc-fs` | The font sizes, each with `-sm` and `-lg` variants. |
| `--n-section-tile`      | The size of the icon tile, with `-sm` and `-lg` variants.                                           |

## CSS classes

Besides the variables, every part can be styled by its class with plain CSS after the `noofpi-ui` import. The component styles live in `@layer components`, so your unlayered CSS overrides them without `!important`.

- `.n-section`
- `.n-section-header`
- `.n-section-icon`
- `.n-section-eyebrow`
- `.n-section-title`
- `.n-section-description`
- `.n-section-actions`
- `.n-section-body`
- `.n-section-footer`

The state is exposed as attributes, so you can style it without extra classes.

| Attribute | Values |
| --- | --- |
| `data-size` | `sm` `md` `md-lg` `lg` |
| `data-align` | `center` `start` |

## Accessibility

The section is a `section` element, and the title is a heading, `h2` by default. Use `headingAs` to keep the heading levels of your page in order. The icon tile is decorative and has `aria-hidden="true"`.
