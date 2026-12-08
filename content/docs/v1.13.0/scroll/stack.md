---
title: NScrollStack
description: Cards that stack and sink as you scroll.
---

# NScrollStack

Its direct children are cards that stick one below the other while you scroll. Each card sinks (smaller, darker and optionally blurred) as the next one arrives and covers it.

::component-example{name="scroll-stack/basic"}
::

## Look

`top` is the space in px between the top of the screen and the first card, such as the height of a fixed header. `offset` is the space in px between the stuck cards, so each one shows its edge, and `gap` is the space between the cards before they stack. `scale`, `dim` and `blur` are how much a card shrinks, darkens and blurs for each card stacked over it.

::component-example{name="scroll-stack/look"}
::

## Notes

The cards need an opaque background, so the ones behind don't show through. The effect follows the scroll of the page. A panel of your own with `overflow: auto` is not tracked, and a parent with `overflow: hidden` stops the cards from sticking.

## API

### Props

| Prop     | Type                 | Default | Description                                                               |
| -------- | -------------------- | ------- | ------------------------------------------------------------------------- |
| `top`    | `number`             | `80`    | The space in px between the top of the screen and the first card.         |
| `offset` | `number`             | `16`    | The space in px between the stuck cards.                                  |
| `gap`    | `number`             | `32`    | The space in px between the cards before they stack.                      |
| `scale`  | `number`             | `0.05`  | How much a card shrinks for each card stacked over it, from `0` to `0.2`. |
| `dim`    | `number`             | `0.08`  | How much a card darkens for each card stacked over it, from `0` to `1`.   |
| `blur`   | `number`             | `0`     | The blur in px of a card for each card stacked over it.                   |
| `as`     | `string` `Component` | `div`   | The element or component to render.                                       |

### Slots

| Slot      | Description                                |
| --------- | ------------------------------------------ |
| `default` | The cards. Each direct child is one card.  |

## Theming

The values are set from the props, as inline variables on the root, so use the props to change them.

| Variable                  | Description                                                                          |
| ------------------------- | ------------------------------------------------------------------------------------ |
| `--n-scroll-stack-top`    | The space above the first card. Set from `top`.                                      |
| `--n-scroll-stack-offset` | The space between the stuck cards. Set from `offset`.                                |
| `--n-scroll-stack-gap`    | The space between the cards. Set from `gap`.                                         |
| `--n-scroll-stack-scale` `--n-scroll-stack-dim` `--n-scroll-stack-blur` | Set from `scale`, `dim` and `blur`.    |
| `--n-scroll-stack-depth`  | Set on each card by the component: how many cards are stacked over it, as a number.  |
| `--n-scroll-stack-i`      | Set on each card by the component: its place in the stack, from `0`.                 |

## CSS classes

Every part can be styled by its class with plain CSS after the `noofpi-ui` import. The component styles live in `@layer components`, so your unlayered CSS overrides them without `!important`.

- `.n-scroll-stack`

Its direct children are the cards.

## Accessibility

The cards stay in the DOM in their order, so the reading order and the keyboard order don't change. With `prefers-reduced-motion` the cards still stick, but don't shrink, darken or blur.
