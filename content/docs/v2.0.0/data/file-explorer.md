---
title: NFileExplorer
description: A file manager with folders, list and grid views, selection, drag and drop, and upload.
---

# NFileExplorer

A file manager for your own data: browse folders, select, rename, delete, move, copy and upload. It only displays and reports. Every change is an event, and you apply it to the `items` you pass in.

::component-example{name="file-explorer/basic" height="520px"}
::

## Items

A `FileItem` has a `value` and a `label`, and optionally `size`, `modified`, `icon`, `description`, `url` and `children`. `type` is inferred from `children` or `loadChildren`: set it to `folder` for an empty folder. The open folder is `v-model:current` (`undefined` is the top level) and the selected values are `v-model:selected`.

## Events

Each event says what the user did. Update your data, and the explorer follows.

| Event           | Payload                         | What to do                                                                  |
| --------------- | ------------------------------- | --------------------------------------------------------------------------- |
| `open`          | `item`                          | A file was opened. Folders are navigated into instead.                      |
| `rename`        | `item`, `label`                 | Change the item's `label`.                                                  |
| `delete`        | `items`                         | Remove the items.                                                           |
| `move`          | `items`, `folder?`              | Items were dropped, or cut and pasted, on `folder`. `undefined` is the top level. |
| `copy`          | `items`, `folder?`              | Add copies of the items to `folder`, with new `value`s.                     |
| `create-folder` | `name`, `parent?`               | Add a new folder to `parent`.                                               |
| `upload`        | `files`, `folder?`              | Add the files to `folder`, or send them to your server.                     |
| `download`      | `items`                         | Files with a `url` are saved by the explorer. Folders are yours to handle, such as a zip. |
| `load`          | `folder`, `children`            | `loadChildren` answered. Store the result as the folder's `children`.       |
| `load-error`    | `error`, `folder`               | `loadChildren` failed.                                                      |

A name that already exists in the folder is refused when creating or renaming.

## Actions

`actions` chooses the built-in actions: `new-folder`, `download`, `copy`, `cut`, `paste`, `rename` and `delete`. All are on by default. Upload is not one of them: switch it on with `showUpload`, which also accepts files dropped from the computer. `accept` filters the file picker.

## Selection, sorting and views

A click selects nothing, and a folder or file opens with a double click or `Enter`. The **Select** button in the toolbar (`v-model:selecting`) turns on click-to-select: it becomes a primary **Done** button, the explorer gets a primary outline, and a click toggles an item. Turning it off clears the selection. `multiple` lets several items be selected, and Ctrl/Cmd-click, Shift-click and `Space` select without the button.

Dragging an item doesn't select it. It moves that item, or the whole selection if the item is already selected, and several items show one "N items" badge. Using any toolbar button clears the selection.

`view` is `list` or `grid` (`v-model:view`). `sort` is `{ key, direction }` with `name`, `size` or `modified` (`v-model:sort`); folders always stay before files. The **Sort** menu in the toolbar works in both views, and the list headers sort too. The search box filters the open folder, and `:searchable="false"` removes it.

## Lazy loading

A folder without `children` is loaded by `loadChildren` the first time it is opened, with a loading state meanwhile. Keep the result with the `load` event so that later changes inside that folder work like anywhere else.

::component-example{name="file-explorer/lazy" height="420px"}
::

## Slots

| Slot      | Props                                                                      | Description                              |
| --------- | -------------------------------------------------------------------------- | ---------------------------------------- |
| `item`    | `item`, `selected`, `rename`                                               | Replaces the name of an item.            |
| `icon`    | `item`                                                                     | Replaces the icon of an item.            |
| `empty`   | -                                                                          | Replaces the text of an empty folder.    |
| `toolbar` | `selectedItems`, `rename`, `remove`, `download`, `copy`, `cut`, `clear`    | Replaces the bar shown while items are selected. |

## Keyboard

| Keys                | Action                                              |
| ------------------- | --------------------------------------------------- |
| Arrow keys, `Home`, `End` | Move between items.                           |
| `Enter`             | Open the item.                                      |
| `Space`             | Select the item.                                    |
| `F2`                | Rename.                                             |
| `Delete`            | Delete the selection.                               |
| `Ctrl/Cmd` + `A`    | Select all, with `multiple`.                        |
| `Ctrl/Cmd` + `C` `X` `V` | Copy, cut and paste.                           |
| `Alt` + `ArrowUp`   | Go up one folder.                                   |
| `Escape`            | Clear the selection, then forget what was copied or cut. |

## Sizes

`size` is `sm`, `md`, `md-lg` or `lg`, and `md` is the default. It sets the text and the height of the rows through `--n-file-explorer-fs`, `--n-file-explorer-small-fs`, `--n-file-explorer-row-h`, `--n-file-explorer-row-py` and `--n-file-explorer-nav-w`, each with `-sm` and `-lg` variants. The rows are at least as high as the tree rows, and the toolbar buttons, search field, folder tree and menus follow `size` too: 28, 36, 40 and 44px high for `sm`, `md`, `md-lg` and `lg`. The button at the end of a file row is a step smaller. Without a `size` the explorer follows the [global default size](/docs/config-provider).

## API

### Props

| Prop                | Type                                          | Default              | Description                                                      |
| ------------------- | --------------------------------------------- | -------------------- | ---------------------------------------------------------------- |
| `items`             | `FileItem[]`                                  | `[]`                 | The top level files and folders.                                 |
| `size`              | `sm` `md` `md-lg` `lg`                                | `md`                 | The size of the rows and the text. Follows the global default size. |
| `current`           | `string` `number`                             | `-`                  | The open folder (`v-model:current`). `undefined` is the top level. |
| `selected`          | `(string \| number)[]`                        | `[]`                 | Selected values (`v-model:selected`).                            |
| `selecting`         | `boolean`                                     | `false`              | Selection mode: a click selects an item (`v-model:selecting`).   |
| `view`              | `list` `grid`                                 | `list`               | How the folder is shown (`v-model:view`).                        |
| `sort`              | `{ key, direction }`                          | `name`, `asc`        | How items are ordered (`v-model:sort`).                          |
| `actions`           | `FileExplorerAction[]`                        | all                  | The built-in actions that are offered.                           |
| `multiple`          | `boolean`                                     | `false`              | Allows selecting several items.                                  |
| `searchable`        | `boolean`                                     | `true`               | Shows a search box that filters the open folder.                 |
| `showUpload`        | `boolean`                                     | `false`              | Shows the Upload button and accepts dropped files.               |
| `rootLabel`         | `string`                                      | `All files`          | Name of the top level, used by the first breadcrumb and the folder tree. |
| `searchPlaceholder` | `string`                                      | `Search this folder…` | Placeholder and accessible name of the search box.              |
| `emptyText`         | `string`                                      | `This folder is empty` | Shown in an empty folder.                                      |
| `label`             | `string`                                      | `File explorer`      | Accessible name.                                                 |
| `loadChildren`      | `(folder: FileItem) => FileItem[] \| Promise<FileItem[]>` | `-`      | Loads a folder without `children` the first time it is opened.   |
| `accept`            | `string`                                      | `-`                  | `accept` of the upload file picker, such as `image/*`.           |
| `disabled`          | `boolean`                                     | `false`              | Disables the explorer.                                           |

### FileItem

| Field         | Type                 | Description                                                              |
| ------------- | -------------------- | ------------------------------------------------------------------------ |
| `value`       | `string` `number`    | Identifies the item.                                                     |
| `label`       | `string`             | The name.                                                                |
| `type`        | `file` `folder`      | Inferred from `children` or `loadChildren`.                              |
| `description` | `string`             | Smaller text under the name.                                             |
| `icon`        | `string` `Component` | Replaces the default file or folder icon.                                |
| `size`        | `number`             | Size in bytes.                                                           |
| `modified`    | `string` `Date`      | The last modification.                                                   |
| `url`         | `string`             | Where the file can be downloaded from. Without it, only `download` is emitted. |
| `disabled`    | `boolean`            | Can't be selected or opened.                                             |
| `children`    | `FileItem[]`         | The content of a folder.                                                 |

## Theming

| Variable                  | Description                                             |
| ------------------------- | ------------------------------------------------------- |
| `--n-file-explorer-nav-w` | Width of the folder tree. Default `15rem`.              |
| `--n-file-explorer-bg`    | Background. Default `#fff`, dark `--ui-neutral-900`.    |
| `--n-file-explorer-nav-bg`| Background of the folder tree.                          |
| `--n-file-explorer-border`| Border color.                                           |
| `--n-file-explorer-fg`    | Text color.                                             |
| `--n-file-explorer-muted` | Color of sizes, dates and descriptions.                 |
| `--n-file-explorer-hover` | Background of a hovered item.                           |
| `--n-file-explorer-selected` | Background of a selected item.                       |
| `--n-file-explorer-drop`  | Highlight of a folder that accepts a drop.              |

## CSS classes

Besides the variables, every part can be styled by its class with plain CSS after the `noofpi-ui` import. The component styles live in `@layer components`, so your unlayered CSS overrides them without `!important`.

- `.n-file-explorer`
- `.n-file-explorer-rename`
- `.n-file-explorer-item`
- `.n-tree-row`
- `.n-file-explorer-nav`
- `.n-file-explorer-nav-title`
- `.n-file-explorer-root`
- `.n-file-explorer-main`
- `.n-file-explorer-toolbar`
- `.n-file-explorer-crumbs`
- `.n-file-explorer-crumb`
- `.n-file-explorer-crumb-separator`
- `.n-file-explorer-tools`
- `.n-file-explorer-sort`
- `.n-file-explorer-views`
- `.n-file-explorer-search`
- `.n-file-explorer-selection`
- `.n-file-explorer-selection-count`
- `.n-file-explorer-body`
- `.n-file-explorer-state`
- `.n-file-explorer-spinner`
- `.n-file-explorer-items`
- `.n-file-explorer-head`
- `.n-file-explorer-sort-button`
- `.n-file-explorer-sr`
- `.n-file-explorer-name`
- `.n-file-explorer-icon`
- `.n-file-explorer-copy`
- `.n-file-explorer-error`
- `.n-file-explorer-size`
- `.n-file-explorer-modified`
- `.n-file-explorer-actions`
- `.n-file-explorer-label`
- `.n-file-explorer-description`
- `.n-file-explorer-empty`
- `.n-file-explorer-sub`
- `.n-file-explorer-footer`
- `.n-file-explorer-hint`
- `.n-file-explorer-upload-input`

The state is exposed as attributes, so you can style it without extra classes.

| Attribute | Values |
| --- | --- |
| `data-size` | `sm` `md-lg` `lg` |
| `data-view` | `grid` |
| `data-selecting` | Present when set. |
| `data-disabled` | Present when set. |
| `data-drop` | Present when set. |
| `data-folder` | Present when set. |
| `data-selected` | Present when set. |
| `data-cut` | Present when set. |
