---
title: NGlow
description: Light effects around an element: glow, gradient, ring, sparkles and more.
---

# NGlow

`NGlow` wraps one element, such as an avatar or a logo, and surrounds it with light. Pick the effects with `effects` and combine them as you like. Everything is plain CSS, uses the colors of your theme and stops with `prefers-reduced-motion`. For a background that fills an area, see [NBlobs](/docs/backgrounds/blobs) and [NShapes](/docs/backgrounds/shapes).

::component-example{name="glow/basic"}
::

## Effects

`effects` is a list. The default is `["glow"]`.

| Effect      | What it does                                                                          |
| ----------- | ------------------------------------------------------------------------------------- |
| `glow`      | A soft light behind the content that pulses slowly.                                   |
| `gradient`  | Multicolor light that turns slowly. The colors come from `colors`.                    |
| `aurora`    | Three colored clouds that drift behind the content.                                   |
| `blur`      | A frosted halo that softens what is behind the content.                               |
| `ring`      | A ring around the content: a spreading ripple, or a gradient that turns.              |
| `orbit`     | A small glowing dot that circles the content.                                         |
| `sparkles`  | Plus signs, stars or dots that twinkle around the content.                            |
| `particles` | Small dots that rise and fade.                                                        |
| `shine`     | A highlight that sweeps across the content now and then.                              |
| `spotlight` | A light under the pointer while it is over the content.                               |

## Size and softness

`size` is how far the light reaches, as a multiple of the content, from `1` to `4`. At `1` the light is as big as the content and hidden behind it, so use a bigger value: `2` doubles it. `blur` adds extra softness in px on top of the fade, and `opacity` is from `0` to `1`.

::component-example{name="glow/size" height="220px"}
::

### Small content

The effects are sized from the content, so on a small element, such as a 10px dot, some of them are not visible:

- `aurora` needs large content. Its clouds are about half the size of the content and are blurred by twice `blur`, and the effect is clipped to the content, so on a small element nothing is left to see. Use it on an avatar, a card or similar.
- `glow` and `gradient` are hidden behind the content at `size="1"`. Use `2` or more.
- `blur` softens what is behind the content, so there is nothing to see on a plain background.

`ring`, `orbit` and `sparkles` stay visible on small content, and so do `glow` and `gradient` with a bigger `size`.

When the content is another component, make sure it takes up space. An [NChip](/docs/components/chip) wraps its content and pins the dot to a corner, so an `NChip` without content inside an `NGlow` has no size. Set `standalone` to render only the dot.

```vue
<NGlow :effects="['ring']" color="success">
  <NChip standalone color="success" size="sm" />
</NGlow>
```

## Full width

`block` makes the glow and its content wrapper fill the available width. To make a button inside full width too, set `block` on the [NButton](/docs/components/button) as well.

::component-example{name="glow/block"}
::

The effects of a block glow don't cause horizontal scrolling, so some of them behave differently:

- `size` sets how far `glow` and `gradient` reach by a fixed length instead of a multiple of the content.
- `aurora` and `blur` reach 1rem.
- `glow` pulses by opacity.
- The pulsing `ring` ripples as a shadow.
- `sparkles` show above and below the content.

## Gradient, aurora and blur

`colors` takes theme color names (`primary`, `secondary`, `neutral`, `success`, `info`, `warning` and `error`) or any CSS color, and `gradient` and `aurora` use them in turn. Without `colors` they use `color` and `secondary`. `color` itself sets the color of the other effects.

::component-example{name="glow/light" height="220px"}
::

## Ring and orbit

`ringStyle` is `pulse`, a ripple that spreads and fades, or `conic`, a gradient that turns around the content. `ringGap` is the space between the content and the ring, and `ringWidth` is its thickness, both in px. `orbitGap` is the distance of the orbiting dot.

::component-example{name="glow/ring" height="220px"}
::

## Sparkles and particles

`sparkleShape` is `plus`, `star` or `dot`, and `sparkleCount` and `particleCount` set how many there are. They are placed from a `seed`, so you get the same result every time, also on the server. Change it for a new layout.

::component-example{name="glow/sparkles" height="220px"}
::

## Shine, spotlight and combining

`shine` and `spotlight` are drawn over the content, clipped to its `shape`. Use `shape="rounded"` or `shape="square"` for a button or a card, so the effects follow its corners. Effects can be mixed in one `NGlow`.

::component-example{name="glow/content" height="220px"}
::

## API

### Props

Native attributes such as `class` and `style` go to the root element.

| Prop            | Type                                                    | Default                       | Description                                                                          |
| --------------- | ------------------------------------------------------- | ----------------------------- | ------------------------------------------------------------------------------------ |
| `effects`       | `GlowEffect[]`                                          | `['glow']`                    | The effects around the content.                                                      |
| `color`         | `string`                                                | `primary`                     | A theme color name or any CSS color.                                                 |
| `colors`        | `string[]`                                              | `color` and `secondary`       | The colors of `gradient` and `aurora`.                                               |
| `shade`         | `number`                                                | `500`                         | The shade of a color name, from `50` to `950`. The nearest shade is used.            |
| `shape`         | `circle` `rounded` `square`                             | `circle`                      | The outline of the effects, matching the content.                                    |
| `block`         | `boolean`                                               | `false`                       | Fills the available width. See [Full width](#full-width).                            |
| `size`          | `number`                                                | `1.6`                         | How far the light reaches, as a multiple of the content, from `1` to `4`.            |
| `blur`          | `number`                                                | `12`                          | Extra softness of the light, in px.                                                  |
| `opacity`       | `number`                                                | `0.6`                         | The strength of the light, from `0` to `1`.                                          |
| `ringStyle`     | `pulse` `conic`                                         | `pulse`                       | A spreading ripple, or a turning gradient.                                           |
| `ringGap`       | `number`                                                | `4`                           | The space between the content and the ring, in px.                                   |
| `ringWidth`     | `number`                                                | `2` (`3` for `conic`)         | The thickness of the ring, in px.                                                    |
| `orbitGap`      | `number`                                                | `8`                           | The space between the content and the orbiting dot, in px.                           |
| `sparkleCount`  | `number`                                                | `8`                           | The number of sparkles, from `0` to `40`.                                            |
| `sparkleShape`  | `plus` `star` `dot`                                     | `plus`                        | The shape of a sparkle.                                                              |
| `particleCount` | `number`                                                | `12`                          | The number of particles, from `0` to `40`.                                           |
| `seed`          | `number`                                                | `1`                           | The same seed gives the same sparkles and particles. Change it to get a new layout.  |
| `animate`       | `boolean`                                               | `true`                        | Moves the effects. Set `false` for a still picture.                                  |
| `duration`      | `number`                                                | `3`                           | The seconds of one cycle. A bigger number is slower.                                 |
| `as`            | `string` `Component`                                    | `div`                         | The element or component to render.                                                  |

The lists of values are exported as `GLOW_EFFECTS`, `GLOW_SHAPES`, `GLOW_RING_STYLES` and `GLOW_SPARKLE_SHAPES`.

### Slots

| Slot      | Description                                      |
| --------- | ------------------------------------------------ |
| `default` | The element the effects are drawn around.        |

## Theming

The component sets its CSS variables from the props, as inline styles, so use the props to change them. The variables are there for CSS inside the component to read.

| Variable               | Description                                                           |
| ---------------------- | --------------------------------------------------------------------- |
| `--n-glow-color`       | The color of the effects. Set from `color` and `shade`.               |
| `--n-glow-conic`       | The colors of `gradient`. Set from `colors`.                          |
| `--n-glow-size`        | How far the light reaches. Set from `size`.                           |
| `--n-glow-blur`        | The extra softness. Set from `blur`.                                  |
| `--n-glow-opacity`     | The strength of the light. Set from `opacity`.                        |
| `--n-glow-duration`    | The length of one cycle. Set from `duration`.                         |
| `--n-glow-ring-gap`    | The space of the ring. Default `4px`. Set from `ringGap`.             |
| `--n-glow-ring-width`  | The thickness of the ring. Set from `ringWidth`.                      |
| `--n-glow-orbit-gap`   | The space of the orbiting dot. Default `8px`. Set from `orbitGap`.    |

## CSS classes

Besides the variables, every part can be styled by its class with plain CSS after the `noofpi-ui` import. The component styles live in `@layer components`, so your unlayered CSS overrides them without `!important`.

- `.n-glow`
- `.n-glow-layer`
- `.n-glow-content`
- `.n-glow-halo`
- `.n-glow-gradient`
- `.n-glow-aurora`
- `.n-glow-cloud`
- `.n-glow-frost`
- `.n-glow-ring`
- `.n-glow-orbit`
- `.n-glow-sparkles`
- `.n-glow-spark`
- `.n-glow-particles`
- `.n-glow-particle`
- `.n-glow-shine`
- `.n-glow-spotlight`

The state is exposed as attributes, so you can style it without extra classes.

| Attribute | Values |
| --- | --- |
| `data-block` | Present when set. |
| `data-shape` | `circle` `rounded` `square` |
| `data-animate` | Present when set. |
| `data-ring` | `pulse` `conic` |
| `data-spark` | `plus` `star` `dot` |

## Accessibility

The effects are decorative. The layer that holds them has `aria-hidden="true"`, and the content in the default slot is not hidden. The effects around the content do not catch clicks. The animations are disabled with `prefers-reduced-motion`. The `shine`, `orbit` and `particles` effects are hidden then, and the others stay still.
