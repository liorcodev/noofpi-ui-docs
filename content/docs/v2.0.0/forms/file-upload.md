---
title: NFileUpload
description: Accessible drag-and-drop file selection with validation and previews.
---

# NFileUpload

Select one or more files by browsing or dropping. The component keeps the selected `File` objects in
`v-model`, validates type and limits, and displays compact removable rows.

::component-example{name="file-upload/basic"}
::

## Validation

`accept` accepts the same comma-separated MIME patterns as the native file input. `maxSize` is measured
in bytes per file, and `maxFiles` applies when `multiple` is enabled. Rejected files emit `error`.

```vue
<NFileUpload
  v-model="files"
  accept="image/png,image/jpeg"
  multiple
  :max-size="5 * 1024 * 1024"
  :max-files="4"
  @error="showError"
/>
```

The messages of rejected files are in English by default. `acceptError`, `sizeError` and `countError` replace them, for example to translate them. `{name}` is the name of the file in the first two, and `{max}` the limit in `countError`. The message is the `message` of the `error` event.

```vue
<NFileUpload
  v-model="files"
  accept="image/png"
  multiple
  :max-size="5 * 1024 * 1024"
  :max-files="4"
  accept-error="{name} is not a PNG image."
  size-error="{name} is over 5 MB."
  count-error="Up to {max} files."
/>
```

To pick a single profile picture, see [NAvatarUpload](/docs/forms/avatar-upload).

## Sizes

`size` is `sm`, `md`, `md-lg` or `lg`, and `md` is the default. It sets the height of the dropzone, its padding and the font size.

```vue
<NFileUpload v-model="files" size="sm" />
```

Without a `size` the upload follows the [global default size](/docs/config-provider).

## API

| Prop          | Type                   | Default                  | Description                            |
| ------------- | ---------------------- | ------------------------ | -------------------------------------- |
| `modelValue`  | `File[]`               | `[]`                     | Selected files (`v-model`).            |
| `accept`      | `string`               | `-`                      | Native MIME or extension filter.       |
| `multiple`    | `boolean`              | `false`                  | Allows selecting several files.        |
| `size`        | `sm` `md` `md-lg` `lg`         | `md`                     | The size of the dropzone. Follows the global default size. |
| `maxSize`     | `number`               | `-`                      | Maximum bytes per file.                |
| `maxFiles`    | `number`               | `-`                      | Maximum selected file count.           |
| `acceptError` | `string`               | `"{name} is not an accepted file type."` | The message for a file that doesn't match `accept`. `{name}` is the file name. |
| `sizeError`   | `string`               | `"{name} is too large."` | The message for a file over `maxSize`. `{name}` is the file name. |
| `countError`  | `string`               | `"You can upload at most {max} files."` | The message for going over `maxFiles`. `{max}` is the limit. |
| `name`        | `string`               | `-`                      | Native form field name.                |
| `disabled`    | `boolean`              | `false`                  | Disables browsing, dropping and removal. |
| `invalid`     | `boolean`              | `false`                  | Applies invalid form styling.          |
| `label`       | `string`               | `Choose files`           | Accessible input label.                |
| `description` | `string`               | `-`                      | Requirements shown in the dropzone.    |
| `icon`        | `string` `Component`   | upload icon              | Dropzone icon.                         |

### Slots

| Slot       | Props                          | Description                         |
| ---------- | ------------------------------ | ----------------------------------- |
| `dropzone` | -                              | Replaces the complete drop target.  |
| `file`     | `file`, `index`, `remove`      | Replaces one selected-file row.     |

## Theming

Override the tokens after the `noofpi-ui` import.

```css
:root {
  --n-upload-min-h: 12rem;
}
```

| Variable                                  | Description                                                        |
| ----------------------------------------- | ------------------------------------------------------------------ |
| `--n-upload-min-h`                        | Minimum height of the dropzone. Default `9.5rem`.                  |
| `--n-upload-p`                            | Padding of the dropzone. Default `1.5rem`.                         |
| `--n-upload-fs`                           | Font size of the dropzone text. Default `0.875rem`.                |
| `--n-upload-min-h-sm` `--n-upload-min-h-lg` | Height for `sm` and `lg`. Default `7rem` and `12rem`.            |
| `--n-upload-p-sm` `--n-upload-p-lg`       | Padding for `sm` and `lg`. Default `1rem` and `2rem`.              |
| `--n-upload-fs-sm` `--n-upload-fs-lg`     | Font size for `sm` and `lg`. Default `0.8125rem` and `1rem`.       |

## CSS classes

Besides the variables, every part can be styled by its class with plain CSS after the `noofpi-ui` import. The component styles live in `@layer components`, so your unlayered CSS overrides them without `!important`.

- `.n-file-upload`
- `.n-file-upload-input`
- `.n-file-upload-dropzone`
- `.n-file-upload-icon-wrap`
- `.n-file-upload-icon`
- `.n-file-upload-copy`
- `.n-file-upload-description`
- `.n-file-upload-error`
- `.n-file-upload-list`
- `.n-file-upload-file`
- `.n-file-upload-file-icon`
- `.n-file-upload-file-copy`
- `.n-file-upload-file-name`
- `.n-file-upload-file-size`

The state is exposed as attributes, so you can style it without extra classes.

| Attribute | Values |
| --- | --- |
| `data-size` | `sm` `lg` |
| `data-disabled` | Present when set. |
| `data-dragging` | Present when set. |
| `data-invalid` | Present when set. |
