---
title: NAvatarUpload
description: An avatar the user clicks, or drops an image onto, to change it.
---

# NAvatarUpload

An avatar that can be changed. The user clicks it, or drops an image onto it, to pick a picture. A small camera badge shows that it can be changed, and gives way to a hover overlay. The component only picks and previews the file. The app uploads it and then sets `src`.

::component-example{name="avatar-upload/basic"}
::

## Picking a picture

The picked image is previewed at once and emitted with `select` as a `File`. A new `src` means the app applied the change, so the preview is dropped and `src` is shown. `reset()` drops the preview by hand, for example after a failed upload. It is exposed on the component instance.

```vue
<script setup lang="ts">
const avatar = useTemplateRef('avatar');

async function onSelect(file: File) {
  try {
    await uploadAvatar(file);
  } catch {
    avatar.value?.reset();
  }
}
</script>

<template>
  <NAvatarUpload ref="avatar" :src="user.avatar" alt="Jane Doe" @select="onSelect" />
</template>
```

## Validation

`accept` takes the same comma-separated MIME patterns as a native file input and defaults to `image/jpeg,image/png,image/webp`. `maxSize` is measured in bytes. A rejected file is not previewed. The component shows the message under the avatar and emits `error` with its `type` (`accept` or `size`), the `file` and the `message`. `acceptError` and `sizeError` replace the English messages, where `{name}` is the file name.

The message is at most `12rem` wide, so a long file name wraps. `hideError` hides it on screen, for example to show it in a toast from the `error` event. Screen readers still get it.

::component-example{name="avatar-upload/validation"}
::

## Glow

`glow` takes the props of [NGlow](/docs/backgrounds/glow) and puts the glow around the avatar only, so a rejection message doesn't stretch it. Don't wrap the whole component in an `NGlow`, because the glow would then cover the message too.

Pick a file over 1 MB on each avatar below. The first shows the message, and the second hides it with `hideError` and shows a toast.

::component-example{name="avatar-upload/glow"}
::

## Appearance

It takes the props of [NAvatar](/docs/components/avatar): `src`, `alt`, `text`, `icon`, `size`, `shape` and `color`. `badge` turns the camera badge off, `badgeIcon` and `badgeColor` change it, and `overlayIcon` changes the icon of the hover overlay. `badgeSize` and `overlayIconSize` set their sizes. On square avatars, the badge sits at the corner. `loading` dims the avatar, shows a spinner and blocks changes, and `disabled` blocks them too.

::component-example{name="avatar-upload/appearance"}
::

## Removing the picture

While there is a picture, a remove button appears on the avatar and emits `remove`. `removable` set to `false` hides it. The app deletes the picture and clears `src`.

## Accessibility

The avatar is a button named by `changeLabel`, and the remove button is named by `removeLabel`. A rejection message is announced with `role="alert"` and described by the button, also with `hideError`. `loading` sets `aria-busy`. `changeLabel`, `removeLabel`, `acceptError` and `sizeError` replace the English texts, for example to translate them.

## API

### Props

| Prop              | Type                                                               | Default                             | Description                                                                          |
| ----------------- | ------------------------------------------------------------------ | ----------------------------------- | ------------------------------------------------------------------------------------ |
| `src`             | `string`                                                           | `-`                                 | The picture. A new value drops the local preview.                                    |
| `alt`             | `string`                                                           | `-`                                 | The accessible name of the avatar. Its initials are the fallback unless `text` is set. |
| `text`            | `string`                                                           | `-`                                 | The fallback text, used instead of the initials.                                     |
| `icon`            | `string` `Component`                                               | `i-lucide-user`                     | The fallback icon.                                                                   |
| `size`            | `xxs` `xs` `sm` `md` `md-lg` `lg` `xl` `xxl` or a CSS length               | `md`                                | The size of the avatar. Follows the global default size.                             |
| `shape`           | `circle` `rounded` `square`                                        | `circle`                            | The corner shape.                                                                    |
| `color`           | `primary` `secondary` `neutral` `success` `info` `warning` `error` | `neutral`                           | The color of the fallback.                                                           |
| `accept`          | `string`                                                           | `image/jpeg,image/png,image/webp`   | The accepted MIME types, as in a native file input.                                  |
| `maxSize`         | `number`                                                           | `-`                                 | The maximum size of the picture in bytes.                                            |
| `loading`         | `boolean`                                                          | `false`                             | Dims the avatar, shows a spinner and blocks changes, such as while the app uploads.  |
| `disabled`        | `boolean`                                                          | `false`                             | Blocks changes.                                                                      |
| `removable`       | `boolean`                                                          | `true`                              | Shows the remove button while there is a picture.                                    |
| `badge`           | `boolean`                                                          | `true`                              | Shows the camera badge on the avatar.                                                |
| `badgeIcon`       | `string` `Component`                                               | `i-lucide-camera`                   | The icon of the badge.                                                               |
| `badgeColor`      | `primary` `secondary` `neutral` `success` `info` `warning` `error` | `primary`                           | The color of the badge.                                                              |
| `overlayIcon`     | `string` `Component`                                               | `i-lucide-camera`                   | The icon of the overlay that shows on hover.                                         |
| `badgeSize`       | `string`                                                           | `1.75rem`                           | The diameter of the badge, any CSS length. Its icon scales with it.                  |
| `overlayIconSize` | `string`                                                           | `1.5rem`                            | The size of the overlay icon, any CSS length.                                        |
| `changeLabel`     | `string`                                                           | `Change picture`                    | The accessible name of the button that picks a picture.                              |
| `removeLabel`     | `string`                                                           | `Remove picture`                    | The accessible name of the remove button.                                            |
| `acceptError`     | `string`                                                           | `"{name} is not an accepted image type."` | The message for a file that doesn't match `accept`.                            |
| `sizeError`       | `string`                                                           | `"{name} is too large."`            | The message for a file over `maxSize`.                                               |
| `hideError`       | `boolean`                                                          | `false`                             | Hides the rejection message on screen. Screen readers still get it.                  |
| `glow`            | `GlowProps`                                                        | `-`                                 | Wraps the avatar, without the message, in an `NGlow` with these props.               |

### Events

| Event    | Payload           | Description                                                    |
| -------- | ----------------- | -------------------------------------------------------------- |
| `select` | `File`            | A valid picture was picked or dropped. It is previewed at once. |
| `remove` | -                 | The remove button was pressed.                                 |
| `error`  | `FileUploadError` | The file was rejected: `{ type, file, message }`.              |

### Exposed

| Member    | Description                                                            |
| --------- | ---------------------------------------------------------------------- |
| `reset()` | Drops the local preview and shows `src` again, such as after a failed upload. |

## Theming

Override the tokens on the component, or on a wrapper, after the `noofpi-ui` import. `badgeSize` and `overlayIconSize` set the first two for one avatar.

```css
.n-avatar-upload {
  --n-avatar-upload-badge-size: 2rem;
}
```

| Variable                              | Description                                           |
| ------------------------------------- | ----------------------------------------------------- |
| `--n-avatar-upload-badge-size`        | Diameter of the badge. Default `1.75rem`.             |
| `--n-avatar-upload-overlay-icon-size` | Size of the overlay icon. Default `1.5rem`.           |
| `--n-avatar-upload-overlay`           | Color of the hover overlay. Default a 50% black.      |

## CSS classes

Besides the variables, every part can be styled by its class with plain CSS after the `noofpi-ui` import. The component styles live in `@layer components`, so your unlayered CSS overrides them without `!important`.

- `.n-avatar-upload`
- `.n-avatar-upload-frame`
- `.n-avatar-upload-input`
- `.n-avatar-upload-trigger`
- `.n-avatar-upload-icon`
- `.n-avatar-upload-badge`
- `.n-avatar-upload-remove`
- `.n-avatar-upload-error`

The state is exposed as attributes, so you can style it without extra classes.

| Attribute       | Values                                                             |
| --------------- | ------------------------------------------------------------------ |
| `data-shape`    | `circle` `rounded` `square`                                        |
| `data-disabled` | Present when set.                                                  |
| `data-loading`  | Present when set.                                                  |
| `data-dragging` | Present while a file is dragged over the avatar.                   |
| `data-hidden`   | Present on the message with `hideError`.                           |
| `data-color`    | `primary` `neutral` `success` `secondary` `info` `warning` `error` (on the badge) |
