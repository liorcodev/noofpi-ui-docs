---
title: NCodeBlock
description: Shows code or JSON with light syntax coloring and a copy button.
---

# NCodeBlock

Shows `code`, or a `json` value as formatted JSON, with a copy button. It colors JSON, TypeScript / JavaScript and Bash; any other language is shown as plain text.

::component-example{name="code-block/basic"}
::

## JSON

`json` takes any value and shows it indented. `language` is then `json` unless you give another.

::component-example{name="code-block/json"}
::

## Languages

`language` is `json`, `ts` (also `tsx`, `js`, `jsx`, `javascript`, `typescript`) or `bash` (also `sh`, `shell`, `zsh`). It is shown in the header unless you give a `title`, which replaces it. Without either there is no header, and the copy button floats in the corner.

## Options

`lineNumbers` numbers the lines, `wrap` wraps long lines instead of scrolling, `maxHeight` is a CSS height after which the code scrolls, and `copyable` turns the copy button off.

::component-example{name="code-block/options"}
::

## Accessibility

The code is a focusable `role="region"` named by the header (or "Code"), so a keyboard user can scroll it. `copyLabel` and `copiedLabel` are the names of the copy button before and after copying. The code is always left to right, also in a right-to-left page.

## API

### Props

| Prop          | Type      | Default  | Description                                                              |
| ------------- | --------- | -------- | ------------------------------------------------------------------------ |
| `code`        | `string`  | `-`      | The text to show.                                                        |
| `json`        | `unknown` | `-`      | A value to show as formatted JSON, instead of `code`.                    |
| `language`    | `string`  | `-`      | Colors the code, and is shown in the header.                             |
| `title`       | `string`  | `-`      | Shown in the header, instead of `language`.                              |
| `copyable`    | `boolean` | `true`   | Shows a copy button.                                                     |
| `lineNumbers` | `boolean` | `false`  | Numbers the lines.                                                       |
| `wrap`        | `boolean` | `false`  | Wraps long lines instead of scrolling.                                   |
| `maxHeight`   | `string`  | `-`      | A CSS max-height of the code, which then scrolls, such as `20rem`.       |
| `copyLabel`   | `string`  | `Copy`   | The accessible name of the copy button.                                  |
| `copiedLabel` | `string`  | `Copied` | The accessible name of that button right after copying.                  |

## Theming

The colors are CSS variables. Override them after the `noofpi-ui` import.

```css
:root {
  --n-code-bg: #0b1020;
  --n-code-string: #86efac;
}
```

| Variable                                                                  | Description                         |
| ------------------------------------------------------------------------- | ----------------------------------- |
| `--n-code-bg` `--n-code-fg` `--n-code-border` `--n-code-muted`            | The block, and comments and numbers. |
| `--n-code-key` `--n-code-string` `--n-code-number` `--n-code-boolean`     | JSON tokens.                        |
| `--n-code-null` `--n-code-keyword` `--n-code-function` `--n-code-type`    | Code tokens.                        |
| `--n-code-variable` `--n-code-flag`                                       | Variables and Bash flags.           |

## CSS classes

Every part can be styled by its class with plain CSS after the `noofpi-ui` import. The component styles live in `@layer components`, so your unlayered CSS overrides them without `!important`.

- `.n-code-block`
- `.n-code-block-header`
- `.n-code-block-title`
- `.n-code-block-copy`
- `.n-code-block-scroll`
- `.n-code-block-code`
- `.n-code-line`
- `.n-code-line-text`
- `.n-token`

| Attribute           | Values                                                                                          |
| ------------------- | ----------------------------------------------------------------------------------------------- |
| `data-wrap`         | Present when `wrap` is set.                                                                     |
| `data-line-numbers` | Present when `lineNumbers` is set.                                                              |
| `data-header`       | Present when there is a header.                                                                 |
| `data-token`        | On `.n-token`: `key` `string` `number` `boolean` `null` `keyword` `function` `type` `variable` `flag` `comment` |
