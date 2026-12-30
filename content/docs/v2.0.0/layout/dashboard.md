---
title: NDashboard and NSidebar
description: The app layout: header, collapsible sidebar and scrolling content.
---

# NDashboard and NSidebar

`NDashboard` is the page layout of an app: a header on top and a sidebar beside the main content, which scrolls on its own. From the `breakpoint` up the sidebar is always visible. Below it, the sidebar is a drawer opened by a button that the `NHeader` inside the dashboard shows by itself.

::component-example{name="dashboard/basic" height="480px"}
::

## Sizing

By default `NDashboard` fills the viewport: it is `100dvh` tall, and only the main content scrolls. To fit it into another box, give it a height of your own, such as `h-full` inside a parent with a fixed height. The examples on this page do that.

## Padding

`size` sets the padding of the main content. When set, it's also the size of the `NHeader` and `NSidebar` inside, unless they set their own. `paddingY` overrides only its vertical padding, with any CSS length such as `padding-y="0"`, and leaves the horizontal padding as it is.

## Scrollbar

The main area scrolls on its own. `scrollbar="stable"` always reserves the space of its scrollbar, so the content doesn't shift when a page grows past the viewport. `thin` makes the scrollbar thin and `hidden` hides it while the area still scrolls.

## Mobile drawer

Below the `breakpoint` the sidebar slides in over the content. It closes on `Esc`, a backdrop click, a link click, or when the viewport grows past the breakpoint. Bind the state with `v-model:open`. Resize the window to see it.

- Use `:container="false"` on the `NHeader` so that it spans the full width.
- On phones the sidebar button sits at the end of the header, so the logo stays in place, and the header's buttons stay in the bar instead of its menu.
- Name the sidebar button with `sidebarLabel` on the header (default `"Sidebar"`).
- A header with nothing for its menu (no `items`, `nav` or `mobile` slot) has no hamburger button at all.

## Right to left

With `dir="rtl"` on the dashboard or on `html` the sidebar moves to the right, the drawer slides in from the right, and the arrows flip.

## Collapsible sidebar

`collapsible` adds a round button on the edge of the sidebar that collapses it to a rail of icons. Collapsed, links show only their icon (or their first letter) with the label as a tooltip, and group headings become dividers. Inside an `NDashboard` the button only shows from the `breakpoint` up. Bind the state with `v-model:collapsed`.

::component-example{name="dashboard/collapsible" height="480px"}
::

## Active links

With plain `a` links the sidebar link that matches the current URL is marked with `aria-current="page"`. Only one link is active across `items` and every group: a matching URL wins over `active`, which is the fallback when none matches. A router component passed to `linkAs` marks its own links.

## Sidebar slots

The `header`, default and `footer` slots all get `{ collapsed }` so that you can adapt to the rail. The default slot replaces `items` and `groups`, and the footer is pinned to the bottom.

::component-example{name="dashboard/sidebar-slots" height="480px"}
::

## Standalone sidebar

`NSidebar` also works on its own, outside a dashboard. It fills the height of its parent.

::component-example{name="dashboard/sidebar-standalone"}
::

## Colors and icons

`background` and `darkBackground` on `NDashboard` set the background color in light and in dark mode, for example `background="white"`. A mode you leave out keeps its default `--n-dashboard-bg`.

`iconSize` on `NSidebar` sets the size of the link icons with any CSS length. Icons take the font size of the links, so they follow `size`. A fixed value such as `"22px"` stays the same at every size, while an `em` value such as `"1.375em"` still follows it. The hovered and the current links use `--n-sidebar-hover`, `--n-sidebar-active-bg` and `--n-sidebar-active-fg`.

## API

### NDashboard props

| Prop           | Type                | Default | Description                                                   |
| -------------- | ------------------- | ------- | ------------------------------------------------------------- |
| `breakpoint`   | `sm` `md` `lg` `xl` | `lg`    | The width from which the sidebar is always visible.           |
| `scrollbar`    | `auto` `stable` `thin` `hidden` | `auto` | The scrollbar of the main area. `stable` always reserves its space so the content doesn't shift, `thin` makes it thin and `hidden` hides it. |
| `size`         | `sm` `md` `md-lg` `lg` | `md` | The padding of the main content. When set, also the size of the header and sidebar inside. Follows the global default size. |
| `paddingY`     | `string`            |         | The vertical padding of the main content, any CSS length such as `"0"` or `"1rem"`. Defaults to the padding set by `size`. |
| `background`   | `string`            |         | The background color in light mode, any CSS color such as `"white"`. Defaults to `--n-dashboard-bg`. |
| `darkBackground` | `string`          |         | The background color in dark mode, any CSS color. Defaults to the dark `--n-dashboard-bg`. |
| `v-model:open` | `boolean`           | `false` | The state of the mobile sidebar drawer.                       |

### NDashboard slots

| Slot      | Description                                                           |
| --------- | --------------------------------------------------------------------- |
| `header`  | The top bar, usually an `NHeader`, which gets the sidebar button.     |
| `sidebar` | The sidebar, usually an `NSidebar`.                                   |
| `default` | The main content.                                                     |

### NSidebar props

| Prop                | Type                 | Default              | Description                                                                          |
| ------------------- | -------------------- | -------------------- | ------------------------------------------------------------------------------------ |
| `items`             | `HeaderItem[]`       | `[]`                 | The links shown first, without a heading.                                            |
| `groups`            | `SidebarGroup[]`     | `[]`                 | The links under headings.                                                            |
| `size`              | `sm` `md` `md-lg` `lg` | `md`               | The size of the links and headings. Follows the `size` of the `NDashboard` around it, then the global default size. |
| `border`            | `boolean`            | `true`               | Shows the end border.                                                                |
| `iconSize`          | `string`             |                      | The size of the link icons, any CSS length such as `"1.375em"`. Defaults to the font size of the links. |
| `collapsible`       | `boolean`            | `false`              | Shows a button that collapses the sidebar to a rail of icons.                        |
| `v-model:collapsed` | `boolean`            | `false`              | The collapsed state, used with `collapsible`.                                        |
| `linkAs`            | `string` `Component` | `a`                  | The element or component of the links, such as `NoofpiLink`, which gets `to` and not `href`. |
| `label`             | `string`             | `"Sidebar"`          | The accessible name of the navigation.                                               |
| `collapseLabel`     | `string`             | `"Collapse sidebar"` | The accessible name of the collapse button.                                          |
| `expandLabel`       | `string`             | `"Expand sidebar"`   | The accessible name of the expand button.                                            |

### NSidebar slots

| Slot      | Description                                                                         |
| --------- | ----------------------------------------------------------------------------------- |
| `header`  | Above the links, such as a team switcher. Gets `{ collapsed }`.                     |
| `default` | Replaces `items` and `groups`. Gets `{ collapsed }`.                                |
| `footer`  | Below the links, pinned to the bottom, such as the user. Gets `{ collapsed }`.      |

### HeaderItem

| Field      | Type                 | Description                                                         |
| ---------- | -------------------- | ------------------------------------------------------------------- |
| `label`    | `string`             | The text of the link.                                               |
| `to`       | `string`             | The `href` of the link, or the `to` of `linkAs`.                    |
| `icon`     | `string` `Component` | The icon before the label.                                          |
| `active`   | `boolean`            | Fallback marker for the current page (`aria-current="page"`). A link matching the URL takes priority; `false` opts out. |
| `disabled` | `boolean`            | Dims the link and ignores pointer events.                           |
| `target`   | `string`             | The link `target`; `_blank` also adds `rel="noopener noreferrer"`.  |

### SidebarGroup

| Field   | Type           | Description                    |
| ------- | -------------- | ------------------------------ |
| `label` | `string`       | The heading of the group.      |
| `items` | `HeaderItem[]` | The links under the heading.   |

## Theming

The size of the sidebar links follows its `size` (`sm`, `md`, `md-lg` or `lg`). The links are `1.75rem`, `2.25rem`, `2.5rem` and `2.75rem` high, like the rows of [NMenu](/docs/navigation/menu#sizes). An icon taller than the row makes the row grow. Its tokens are `--n-sidebar-fs`, `--n-sidebar-item-h`, `--n-sidebar-icon`, `--n-sidebar-label-fs` and `--n-sidebar-link-px`, each with `-sm` and `-lg` variants. `NDashboard` takes `size` for the padding of the main content: `--n-dashboard-p` with `--n-dashboard-p-sm` (`1rem`) and `--n-dashboard-p-lg` (`2rem`).

```css
:root {
  --n-sidebar-w: 18rem;
}
```

| Variable                  | Description                                                            |
| ------------------------- | ---------------------------------------------------------------------- |
| `--n-dashboard-p`         | Padding of the main content. Default `1.5rem`.                         |
| `--n-dashboard-bg`        | Background. Default `--ui-neutral-50`, `--ui-neutral-900` in dark mode. The `background` and `darkBackground` props override it. |
| `--n-dashboard-backdrop`  | Color of the drawer backdrop. Default `rgb(0 0 0 / 0.4)`.              |
| `--n-sidebar-w`           | Width of the sidebar. Default `16rem`.                                 |
| `--n-sidebar-collapsed-w` | Width of the collapsed rail. Default `4rem`.                           |
| `--n-sidebar-bg`          | Sidebar background. Default `#fff`, `--ui-neutral-950` in dark mode.   |
| `--n-sidebar-border`      | Sidebar border color. Default `--ui-neutral-200`, `--ui-neutral-800` in dark mode. |
| `--n-sidebar-hover`       | Background of a hovered link. Default `--ui-hover`.                    |
| `--n-sidebar-active-bg`   | Background of the current page's link. Default `--ui-primary-50`, `--ui-primary-950` in dark mode. |
| `--n-sidebar-active-fg`   | Text color of the current page's link. Default `--ui-primary-700`, `--ui-primary-300` in dark mode. |
| `--n-sidebar-icon-size`   | Size of the link icons. Default `--n-sidebar-icon` (`1.125rem`). Set by `iconSize`. |

## CSS classes

Besides the variables, every part can be styled by its class with plain CSS after the `noofpi-ui` import. The component styles live in `@layer components`, so your unlayered CSS overrides them without `!important`.

- `.n-dashboard`
- `.n-sidebar`
- `.n-dashboard-body`
- `.n-dashboard-sidebar`
- `.n-dashboard-backdrop`
- `.n-dashboard-main`
- `.n-sidebar-header`
- `.n-sidebar-content`
- `.n-sidebar-group`
- `.n-sidebar-group-label`
- `.n-sidebar-link`
- `.n-sidebar-initial`
- `.n-sidebar-label`
- `.n-sidebar-footer`
- `.n-sidebar-collapse`

The state is exposed as attributes, so you can style it without extra classes.

| Attribute | Values |
| --- | --- |
| `data-size` | `sm` `md-lg` `lg` |
| `data-breakpoint` | `sm` `md` `lg` `xl` |
| `data-open` | Present when set. |
| `data-active` | Present when set. |
| `data-border` | Present when set. |
| `data-collapsed` | Present when set. |
