---
title: NHeader
description: A responsive header with logo, navigation and buttons.
---

# NHeader

A header with a logo, navigation links and buttons on the right. Below the `breakpoint` the navigation and buttons move into a menu opened by a hamburger button.

::component-example{name="header/basic"}
::

## Navigation alignment

`navAlign` places the navigation next to the logo (`left`), centered between the logo and the buttons (`center`), or next to the buttons (`right`).

::component-example{name="header/nav-align"}
::

## Active links

Each item takes an `icon`, can be `disabled`, and opens in a new tab with `target`. With plain `a` links the item that matches the current URL is marked active by itself and follows `hashchange` and `popstate`. Only one item is active: a matching URL wins over `active`, so a stale `active: true` doesn't stay highlighted next to the real page. `active` is the fallback when no item matches, and `active: false` keeps an item from being marked. A router component passed to `linkAs` marks its own links.

::component-example{name="header/active"}
::

## Sizes

`size` is `sm`, `md`, `md-lg` or `lg`, and `md` is the default. It sets the height of the bar, the font size of the brand and the links, and the height of the links, which is the box shown on hover. The links are `1.75rem`, `2.25rem`, `2.5rem` and `2.75rem` high, like the rows of [NMenu](/docs/navigation/menu#sizes).

```vue
<NHeader title="Acme" :items="items" size="sm" />
<NHeader title="Acme" :items="items" size="lg" />
```

Without a `size` the header takes the `size` of the [NDashboard](/docs/layout/dashboard) around it, then follows the [global default size](/docs/config-provider). The `buttons` on the right and the menu and sidebar buttons follow the header's `size`, unless a button sets its own.

`iconSize` sets the size of the navigation link icons with any CSS length. Icons take the font size of the links, so they follow `size`. A fixed value such as `"22px"` stays the same at every size, while an `em` value such as `"1.375em"` still follows it.

## Background

`background` sets the background in light mode and `darkBackground` in dark mode, with any CSS color, for example `background="transparent"`. The mobile menu panel uses the same color. By default the header follows the `--n-header-bg` token.

## Shadow and border

`shadow` adds elevation and `border` toggles the bottom line. `true` is the same as `md`.

::component-example{name="header/shadow"}
::

## Sticky with scroll shadow

`sticky` keeps the header at the top of the viewport. `shadow="scroll"` shows a `md` shadow only once the page, or the scrolling container around the header, is scrolled. Scroll the box below.

::component-example{name="header/sticky-scroll"}
::

## Mobile menu

Below the `breakpoint` a menu button replaces the navigation and the buttons, which move into a panel. The panel closes on `Esc`, an outside click, a link click, or when the viewport grows past the breakpoint. Bind the state with `v-model:open`. A header with nothing for the menu has no menu button. Narrow the window to see it.

::component-example{name="header/mobile-menu"}
::

## Slots

Replace the logo, the navigation or the right side with your own markup. The `nav` and `right` slots are used both in the bar and in the mobile menu, and `mobile` replaces the whole mobile menu.

::component-example{name="header/slots"}
::

## Accessibility

The navigation is a `nav` named by `navLabel`, and the menu button is named by `menuLabel` and exposes `aria-expanded` and `aria-controls`. The active link gets `aria-current="page"`. An icon-only button in `buttons` needs an `aria-label`.

## API

### Props

The defaults of `size`, `shadow`, `sticky`, `border`, `container`, `iconSize`, `background`, `darkBackground`, `breakpoint`, `navAlign` and `linkAs` can be changed by the `header` prop of [NConfigProvider](/docs/config-provider#header-and-footer-defaults).

| Prop           | Type                                                   | Default   | Description                                                                              |
| -------------- | ------------------------------------------------------ | --------- | ---------------------------------------------------------------------------------------- |
| `title`        | `string`                                               | `-`       | The brand text next to the logo.                                                         |
| `logo`         | `string` `Component`                                   | `-`       | The logo icon: an Iconify class, another class, or a component.                          |
| `to`           | `string`                                               | `"/"`     | Where the logo links to.                                                                 |
| `items`        | `HeaderItem[]`                                         | `[]`      | The navigation links.                                                                    |
| `buttons`      | `HeaderButton[]`                                       | `[]`      | The buttons on the right, also shown at the end of the mobile menu.                      |
| `size`         | `sm` `md` `md-lg` `lg`                                         | `md`      | The size of the bar and the links. Follows the global default size.                      |
| `shadow`       | `boolean` `none` `sm` `md` `lg` `xl` `scroll`          | `false`   | The shadow below the header; `true` is `md` and `scroll` is `md` once scrolled.          |
| `sticky`       | `boolean`                                              | `false`   | Sticks the header to the top of the viewport.                                            |
| `border`       | `boolean`                                              | `true`    | Shows the bottom border.                                                                 |
| `container`    | `boolean`                                              | `true`    | Keeps the content within `--n-header-max-w` and centered.                                |
| `iconSize`     | `string`                                               | `-`       | The size of the navigation link icons, any CSS length such as `"1.375em"`. Defaults to the font size of the links. |
| `background`   | `string`                                               | `-`       | The background in light mode, any CSS color such as `"transparent"`. Defaults to `--n-header-bg`. |
| `darkBackground` | `string`                                             | `-`       | The background in dark mode, any CSS color. Defaults to the dark `--n-header-bg`. |
| `breakpoint`   | `sm` `md` `lg` `xl`                                    | `md`      | The width from which the navigation replaces the menu button.                            |
| `navAlign`     | `left` `center` `right`                                | `left`    | Where the navigation sits in the bar.                                                    |
| `linkAs`       | `string` `Component`                                   | `a`       | The element or component of the links, such as `NoofpiLink`, which gets `to` and not `href`. |
| `navLabel`     | `string`                                               | `"Main"`  | The accessible name of the navigation.                                                   |
| `menuLabel`    | `string`                                               | `"Menu"`  | The accessible name of the menu button.                                                  |
| `sidebarLabel` | `string`                                               | `"Sidebar"` | The accessible name of the sidebar button shown inside an `NDashboard`.                |
| `v-model:open` | `boolean`                                              | `false`   | The state of the mobile menu.                                                            |

### Slots

| Slot     | Description                                                                |
| -------- | -------------------------------------------------------------------------- |
| `logo`   | Replaces the logo and the title.                                           |
| `nav`    | Replaces the `items` links, in the bar and in the mobile menu.             |
| `right`  | Replaces the `buttons`, in the bar and in the mobile menu.                 |
| `mobile` | Replaces everything in the mobile menu.                                    |

### HeaderItem

| Field      | Type                 | Description                                                         |
| ---------- | -------------------- | ------------------------------------------------------------------- |
| `label`    | `string`             | The text of the link.                                               |
| `to`       | `string`             | The `href` of the link, or the `to` of `linkAs`.                    |
| `icon`     | `string` `Component` | The icon before the label.                                          |
| `active`   | `boolean`            | Fallback marker for the current page (`aria-current="page"`). A link matching the URL takes priority; `false` opts out. |
| `disabled` | `boolean`            | Dims the link and ignores pointer events.                           |
| `target`   | `string`             | The link `target`; `_blank` also adds `rel="noopener noreferrer"`.  |

### HeaderButton

Any [NButton](/docs/components/button) prop, plus:

| Field        | Type                      | Description                                                    |
| ------------ | ------------------------- | -------------------------------------------------------------- |
| `to`         | `string`                  | Renders the button as `linkAs` pointing here.                  |
| `aria-label` | `string`                  | Required for an icon-only button.                              |
| `onClick`    | `(event: MouseEvent) => void` | Called when the button is clicked.                         |

## Theming

```css
:root {
  --n-header-h: 5rem;
}
```

| Variable                          | Description                                                  |
| --------------------------------- | ------------------------------------------------------------ |
| `--n-header-h`                    | Height of the bar. Default `4rem`.                           |
| `--n-header-brand-fs`             | Font size of the brand. Default `1.125rem`.                  |
| `--n-header-link-fs`              | Font size of the links. Default `--n-item-fs` (`0.875rem`).  |
| `--n-header-link-h`               | Minimum height of a link. Default `--n-item-h` (`2.25rem`).  |
| `--n-header-link-py`              | Vertical padding of a link in the mobile panel. Default `0.5rem`. |
| `--n-header-link-px`              | Horizontal padding of a link. Default `0.75rem`.             |
| `--n-header-h-sm` `--n-header-h-lg` | Bar height for `sm` and `lg`. Default `3.5rem` and `4.5rem`. |
| `--n-header-brand-fs-sm` `--n-header-brand-fs-lg` | Brand size for `sm` and `lg`. Default `1rem` and `1.25rem`. |
| `--n-header-link-fs-sm` `--n-header-link-fs-lg` | Link font size for `sm` and `lg`. Default `0.8125rem` and `1rem`. |
| `--n-header-link-h-sm` `--n-header-link-h-lg` | Link height for `sm` and `lg`. Default `1.75rem` and `2.75rem`. |
| `--n-header-link-h-md-lg` | Link height for `md-lg`. Default `2.5rem`. |
| `--n-header-link-py-sm` `--n-header-link-py-lg` | Link vertical padding in the mobile panel for `sm` and `lg`. Default `0.375rem` and `0.625rem`. |
| `--n-header-link-px-sm` `--n-header-link-px-lg` | Link horizontal padding for `sm` and `lg`. Default `0.625rem` and `0.875rem`. |
| `--n-header-max-w`                | Maximum content width with `container`. Default `80rem`.     |
| `--n-header-px`                   | Horizontal padding. Default `1rem`.                          |
| `--n-header-bg`                   | Background. Default `#fff`, `--ui-neutral-950` in dark mode. |
| `--n-header-border`               | Border color. Default `--ui-neutral-200`, `--ui-neutral-800` in dark mode. |
| `--n-header-hover`                | Background of a hovered link. Default `--ui-hover`.          |
| `--n-header-active-fg`            | Text color of the current page's link. Default `--ui-primary-600`, `--ui-primary-400` in dark mode. |
| `--n-header-icon-size`            | Size of the link icons. Default the font size of the links. Set by `iconSize`. |
| `--n-header-shadow-{sm,md,lg,xl}` | The box shadows of each `shadow` size.                       |

## CSS classes

The variables above cover sizes, the background and the border. For anything else, such as colors, gaps or spacing, target the classes with plain CSS after the `noofpi-ui` import. The component styles live in `@layer components`, so your unlayered CSS wins without `!important`.

```css
.n-header .n-header-right {
  gap: 1rem;
}

.n-header .n-header-link:hover {
  color: var(--color-theme-secondary-500);
}
```

| Class                                    | Element                                                                                                            |
| ---------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| `.n-header`                              | The `header` root. Carries the `data-*` attributes below.                                                           |
| `.n-header-bar`                          | The flex row holding the logo, navigation and right side. Sets the `1.5rem` gap, the height and the horizontal padding. |
| `.n-header-brand`                        | The link around the `logo` and `title`, rendered when `title` or `logo` is set.                                     |
| `.n-header-logo`                         | The logo icon.                                                                                                      |
| `.n-header-title`                        | The `title` text.                                                                                                   |
| `.n-header-nav`                          | The `nav` with the links in the bar. Hidden below the `breakpoint`. Gap `0.25rem`.                                  |
| `.n-header-link`                         | A navigation link, in the bar and in the mobile menu. Add it to your own links in the `nav` slot to get the same style. |
| `.n-header-right`                        | The wrapper of the `buttons` or the `right` slot. Gap `0.5rem`.                                                     |
| `.n-header-toggle`                       | The hamburger button of the mobile menu.                                                                            |
| `.n-header-sidebar-toggle`               | The sidebar button, shown inside an `NDashboard`.                                                                   |
| `.n-header-panel`                        | The mobile menu panel below the bar.                                                                                |
| `.n-header-panel-nav`                    | The `nav` with the links inside the mobile menu panel.                                                              |

The open and close transition of the panel uses `.n-header-panel-enter-active`, `.n-header-panel-leave-active`, `.n-header-panel-enter-from` and `.n-header-panel-leave-to`.

The state is exposed as attributes, so you can style it without extra classes.

| Attribute                                   | On              | Value                                                           |
| ------------------------------------------- | --------------- | --------------------------------------------------------------- |
| `data-size`                                 | `.n-header`     | `sm`, `md`, `md-lg` or `lg`.                                    |
| `data-shadow`                               | `.n-header`     | `none`, `sm`, `md`, `lg` or `xl`. `scroll` resolves to `md` or `none`. |
| `data-nav-align`                            | `.n-header`     | `left`, `center` or `right`.                                    |
| `data-breakpoint`                           | `.n-header`     | `sm`, `md`, `lg` or `xl`.                                       |
| `data-sticky`                               | `.n-header`     | Present when `sticky` is set.                                   |
| `data-border`                               | `.n-header`     | Present when `border` is set.                                   |
| `data-container`                            | `.n-header`     | Present when `container` is set.                                |
| `data-open`                                 | `.n-header`     | Present while the mobile menu is open.                          |
| `data-sidebar`                              | `.n-header`     | Present inside an `NDashboard` with a sidebar.                  |
| `data-active`, `aria-current="page"`        | `.n-header-link` | The current page. A router component such as `NoofpiLink` sets only `aria-current`. |
| `aria-disabled="true"`                      | `.n-header-link` | A `disabled` item.                                              |
