---
title: NLightbox
description: A full-screen image viewer with zoom, pan and swipe.
---

# NLightbox

A full-screen image viewer. Give it `items`, and open it at an image with `v-model:open` and `v-model:index`. It doesn't open without items.

::component-example{name="lightbox/basic"}
::

## Items

Each item has a `src` and optionally `alt`, `title` and `description`. The title and description are shown as a caption below the image.

## Zoom and pan

Zoom with a click on the image, the wheel, a pinch, the keys or the buttons, up to `maxZoom`. A zoomed image is panned by dragging. `:zoom="false"` removes zoom.

## Navigation

With more than one item there are previous and next buttons and a counter, and a swipe changes the image. `loop` wraps around from the last image to the first.

## Keyboard

| Key                  | Action                                  |
| -------------------- | --------------------------------------- |
| `ArrowLeft` `ArrowRight` | Previous and next image, or pan when zoomed. |
| `ArrowUp` `ArrowDown`    | Pan when zoomed.                    |
| `Home` `End`             | First and last image.               |
| `+` `-` `0`              | Zoom in, zoom out and reset.        |
| `Escape`                 | Close, unless `dismissible` is `false`. |

In a right-to-left layout the arrows and the swipe are mirrored.

## API

### Props

| Prop            | Type                                          | Default                 | Description                                     |
| --------------- | --------------------------------------------- | ----------------------- | ----------------------------------------------- |
| `items`         | `LightboxItem[]`                              | `[]`                    | The images.                                     |
| `v-model:open`  | `boolean`                                     | `false`                 | Open state.                                     |
| `v-model:index` | `number`                                      | `0`                     | The shown image.                                |
| `loop`          | `boolean`                                     | `false`                 | Wraps around at the ends.                       |
| `zoom`          | `boolean`                                     | `true`                  | Zoom with click, wheel, pinch, keys and buttons. |
| `maxZoom`       | `number`                                      | `4`                     | The highest zoom.                               |
| `dismissible`   | `boolean`                                     | `true`                  | `Escape` and a click outside the image close it. |
| `size`          | `sm` `md` `md-lg` `lg`                        | `md`                    | The size of the buttons. Follows the global default size. |
| `to`            | `string` `HTMLElement` `false`                | `body`                  | Teleport target, `false` renders it in place.   |
| `label`         | `string`                                      | `Image viewer`          | The accessible name.                            |
| `closeLabel`    | `string`                                      | `Close`                 | The close button.                               |
| `prevLabel`     | `string`                                      | `Previous image`        | The previous button.                            |
| `nextLabel`     | `string`                                      | `Next image`            | The next button.                                |
| `zoomInLabel`   | `string`                                      | `Zoom in`               | The zoom in button.                             |
| `zoomOutLabel`  | `string`                                      | `Zoom out`              | The zoom out button.                            |
| `counterLabel`  | `(position: number, total: number) => string` | `{position} of {total}` | The counter.                                    |
| `errorText`     | `string`                                      | `Image failed to load`  | Shown when an image fails to load.              |

## Theming

| Variable                | Description                                              |
| ----------------------- | -------------------------------------------------------- |
| `--n-lightbox-z`        | Stacking order. Default `90`, above dialogs and popovers, below toasts. |
| `--n-lightbox-backdrop` | Background. Default `rgb(0 0 0 / 0.92)`.                 |

## CSS classes

- `.n-lightbox`
- `.n-lightbox-bar`
- `.n-lightbox-counter`
- `.n-lightbox-actions`
- `.n-lightbox-stage`
- `.n-lightbox-image`
- `.n-lightbox-spinner`
- `.n-lightbox-error`
- `.n-lightbox-prev`
- `.n-lightbox-next`
- `.n-lightbox-caption`
- `.n-lightbox-title`
- `.n-lightbox-description`
