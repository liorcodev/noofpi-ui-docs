---
title: NCommandPalette
description: A fast, accessible command launcher with search and keyboard navigation.
---

# NCommandPalette

A modal command launcher for application actions and navigation. It filters locally, groups
commands, supports keywords and shortcuts, and keeps keyboard focus inside the dialog.

::component-example{name="command-palette/basic"}
::

## Opening and searching

Control visibility with `v-model:open`. Use `v-model:search` to own the search term, or set
`filter="false"` for server-side or asynchronous results.

An item can call `onSelect(event)` and `preventDefault()` to keep the palette open after selection.

```ts
const items = [
  {
    label: 'Open settings',
    group: 'Navigation',
    icon: 'i-lucide-settings',
    shortcut: '⌘ ,',
    keywords: ['preferences', 'account']
  }
];
```

## API

| Prop              | Type              | Default                  | Description                              |
| ----------------- | ----------------- | ------------------------ | ---------------------------------------- |
| `items`           | `CommandItem[]`   | `[]`                     | Commands to display and filter.          |
| `size`            | `sm` `md` `md-lg` `lg`    | `md`                     | The size of the input and the rows. Follows the global default size. |
| `open`            | `boolean`         | `false`                  | Visibility (`v-model:open`).             |
| `search`          | `string`          | `""`                     | Search term (`v-model:search`).          |
| `placeholder`     | `string`          | `Search commands…`       | Search input placeholder and label.      |
| `label`           | `string`          | `Command palette`        | Dialog and listbox accessible name.      |
| `filter`          | `boolean`         | `true`                   | Enables local text and keyword filtering. |
| `emptyTitle`      | `string`          | `No commands found`      | Empty-state title.                       |
| `emptyDescription`| `string`          | `Try a different…`       | Empty-state description.                 |
| `dismissible`     | `boolean`         | `true`                   | Allows Escape and backdrop dismissal.    |

### Item fields

`value`, `label`, `description`, `group`, `icon`, `keywords`, `shortcut`, `disabled`, and `onSelect`.

### Slots

| Slot    | Props               | Description                    |
| ------- | ------------------- | ------------------------------ |
| `item`  | `item`, `active`    | Replaces a command row.        |
| `empty` | -                   | Replaces the empty-state view. |

## Theming

The sizes follow `size` (`sm`, `md`, `md-lg` or `lg`) through `--n-command-input-fs`, `--n-command-item-py`, `--n-command-item-px`, `--n-command-label-fs` and `--n-command-desc-fs`, each with `-sm` and `-lg` variants.

## CSS classes

Besides the variables, every part can be styled by its class with plain CSS after the `noofpi-ui` import. The component styles live in `@layer components`, so your unlayered CSS overrides them without `!important`.

- `.n-command-palette`
- `.n-command-palette-panel`
- `.n-command-palette-search`
- `.n-command-palette-search-icon`
- `.n-command-palette-input`
- `.n-command-palette-close`
- `.n-command-palette-shortcut`
- `.n-command-palette-list`
- `.n-command-palette-group`
- `.n-command-palette-item`
- `.n-command-palette-item-icon`
- `.n-command-palette-item-copy`
- `.n-command-palette-item-label`
- `.n-command-palette-item-description`
- `.n-command-palette-item-shortcut`
- `.n-command-palette-empty`
- `.n-command-palette-footer`
- `.n-command-palette-enter-active`
- `.n-command-palette-leave-active`
- `.n-command-palette-enter-from`
- `.n-command-palette-leave-to`

The state is exposed as attributes, so you can style it without extra classes.

| Attribute | Values |
| --- | --- |
| `data-size` | `sm` `lg` |
| `data-active` | Present when set. |
