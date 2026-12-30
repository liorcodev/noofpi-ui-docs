---
title: NTable
description: A sortable, responsive data table.
---

# NTable

A data table. Wide tables scroll sideways inside their own box, so the page never overflows, and narrow screens can show each row as a card instead.

::component-example{name="table/basic"}
::

## Sorting

Set `sortable` on a column to turn its header into a button. A click cycles ascending, descending, and unsorted. Numbers, dates and text sort naturally (`Item 2` comes before `Item 10`), and empty values stay last in both directions. Bind the sorted column with `v-model:sort`; it also works without it.

::component-example{name="table/sorting"}
::

## Server-side sorting

With `manualSort` the table does not sort the `data` itself. It only reports the `sort` so that you can sort the rows yourself, for example on the server.

::component-example{name="table/manual-sort"}
::

## Search, filters and pagination

`NTable` shows the rows you give it. To search, filter, sort and page them, use `useTableState` with [NFilterBar](/docs/data/filter-bar) and [NPagination](/docs/navigation/pagination). It keeps the state in one place and returns what each component needs, so you spread it with `v-bind`:

```vue
<script setup lang="ts">
import { useTableState } from 'noofpi-ui';

const table = useTableState(users, { columns, filters, pageSize: 10 });
</script>

<template>
  <NFilterBar v-bind="table.bind.filterBar" />
  <NTable v-bind="table.bind.table" row-key="id" />
  <NPagination v-bind="table.bind.pagination" />
</template>
```

The first argument is the rows: an array, a ref or a getter. The search looks at every column except those with `searchable: false`, or at the `searchKeys` you give, or at the text that `searchText` returns for a row. Each filter matches the field of the row with its `key`:

| Filter type   | A row matches when                                                          |
| ------------- | --------------------------------------------------------------------------- |
| `select`      | the field equals the value.                                                 |
| `multiselect` | the field is one of the values, or, if the field is an array, one of them is. |
| `boolean`     | the field is truthy for `true` or falsy for `false`.                        |
| `number`      | the field equals the number.                                                |
| `text`        | the field contains the text, ignoring case.                                 |
| `date`        | the field, a `Date` or a date string, is that `YYYY-MM-DD` day.             |
| `daterange`   | the day of the field is within the range, ends included.                    |

For anything else, `match` takes a function per filter `key`, and `filterFn` replaces the search and all the filters. The sort menu of the filter bar lists the `sortable` columns, and it shares its sort with the header buttons of the table.

The page goes back to 1 when the search, a filter, the sort or the page size changes, and it always stays within the pages, so a shrinking list never leaves you on an empty page.

::component-example{name="table/search-pagination"}
::

`emptyKind` tells why there are no rows: `"no-data"` when there is nothing to show, `"no-results"` when the search and filters hide everything. `bind.table` already sets `empty` from it (`empty: { noData, noResults }` changes the texts), and an `empty` slot can use it too.

## Server-side data

With `manual: true` the state is still kept, but the rows are not filtered, sorted or paged: you give it the rows of the current page and the `total` of all of them. `query` holds what a server needs: `{ search, filters, sort, page, pageSize }`. Watch it and fetch.

::component-example{name="table/server-data"}
::

## Your own state

`filter` (the search, the filters and the sort) and `page` accept your own refs, for example ones that live in the URL. `initial` sets the starting values, and a `pageSize` ref lets the user change the page size.

```ts
const filter = ref({ search: '', filters: {}, sort: null });
const page = ref(1);

const table = useTableState(users, { columns, filter, page, pageSize: 10 });
```

## Custom cells and headers

The `cell-<key>` slot renders a cell with `{ row, value, index, column }`, and `header-<key>` renders a header with `{ column }`. The `footer` slot sits below the rows, outside the scroll area, such as for pagination.

::component-example{name="table/cells"}
::

## Row actions

`rowActions` is a function from a row to the items of its actions menu: `MenuItem[]`, or an array of arrays for groups. The menu, a ghost icon button named by `actionsLabel`, fills the `actions` column, which you declare in `columns` like any other, unless that column has its own `cell-actions` slot. `actionsKey` changes which column it is, and a row without items gets an empty cell.

::component-example{name="table/row-actions" height="360px"}
::

`actionsIcon` replaces the icon of the button, and `actionsButton` takes any [NButton](/docs/components/button) props, such as `size`, `variant` and `color`. The items are those of [NMenu](/docs/navigation/menu), so they can have an `icon`, a `color`, a `to` and an `onSelect`.

## Size, border and stripes

`size` sets the padding and the font size. `border` sets the strength of the outer border and the row lines, or removes them with `none`. `striped` alternates the row backgrounds. Rows highlight under the pointer unless `hoverable` is `false`.

::component-example{name="table/appearance"}
::

## Columns

A column can be aligned with `align`, given a `width`, kept on one line with `nowrap`, and hidden on narrower screens with `hideBelow`. Resize the window to see the columns disappear.

::component-example{name="table/hide-columns"}
::

## Stacked on small screens

`stackBelow` turns every row into a card of `label: value` lines below a breakpoint, using the `label` of each column. Only sortable headers remain, as a row of buttons. Resize the window to see it.

::component-example{name="table/stacked"}
::

## Loading and empty

`loading` shows a spinner when there are no rows and dims the rows otherwise. Without rows the `empty` text is shown, or the `empty` slot. The `loading` slot replaces the spinner and `loadingLabel`.

::component-example{name="table/states"}
::

## Maximum height

`maxHeight` limits the table to a CSS height. The rows scroll and the header stays in view.

::component-example{name="table/max-height"}
::

## Clickable rows

`clickable` gives rows a pointer, lets them take focus, and emits `rowClick` on a click or `Enter`. Clicks on links, buttons and form controls inside a row do not trigger it.

::component-example{name="table/clickable"}
::

## Typed rows

`NTable` is generic, so `row` in the `cell-<key>` slots, the `rowKey` function and the `rowClick` event take the type of the array you pass to `data`. Interfaces work too, not only types with an index signature. Without typed data, `row` is a `TableRow` (`Record<string, unknown>`).

```vue
<script setup lang="ts">
interface User {
  id: string;
  email: string;
}
const users: User[] = [];
</script>

<template>
  <NTable :columns="columns" :data="users" row-key="id">
    <template #cell-email="{ row }">{{ row.email }}</template>
  </NTable>
</template>
```

`value` in a `cell-<key>` slot has the type of that field, so `value` in `#cell-email` is a `string` here. A column that is not a field of the row, such as an `actions` column, has a `value` of type `unknown`.

## Accessibility

The scroll area is a focusable region named by `caption`, or by `label` without one. Sortable headers expose `aria-sort`, and the table is marked `aria-busy` while loading.

## API

### Props

| Prop            | Type                                         | Default      | Description                                                                          |
| --------------- | -------------------------------------------- | ------------ | ------------------------------------------------------------------------------------ |
| `columns`       | `TableColumn[]`                              | required     | The column definitions.                                                              |
| `data`          | `T[]`                                        | `[]`         | The rows, as an array of objects. `T` is the type of the rows.                       |
| `rowKey`        | `string` `Function`                          | the index    | The key in the row, or a function `(row: T, index) => key`, that identifies it.      |
| `caption`       | `string`                                     | `-`          | The title above the table, also its accessible name.                                 |
| `label`         | `string`                                     | `"Table"`    | The accessible name when there is no `caption`.                                      |
| `size`          | `sm` `md` `md-lg` `lg`                               | `md`         | The padding and font size.                                                           |
| `border`        | `none` `sm` `md` `lg`                        | `sm`         | The strength of the outer border and row lines; `none` removes them.                 |
| `striped`       | `boolean`                                    | `false`      | Alternates the row backgrounds.                                                      |
| `hoverable`     | `boolean`                                    | `true`       | Highlights the row under the pointer.                                                |
| `stackBelow`    | `sm` `md` `lg` `xl`                          | `-`          | Shows each row as a card below this breakpoint instead of scrolling sideways.        |
| `maxHeight`     | `string`                                     | `-`          | A CSS height, such as `"24rem"`; the rows scroll and the header stays in view.       |
| `loading`       | `boolean`                                    | `false`      | Shows a spinner when there are no rows and dims the rows otherwise.                  |
| `empty`         | `string`                                     | `"No data"`  | The text shown when there are no rows.                                               |
| `loadingLabel`  | `string`                                     | `"Loading…"` | The text next to the spinner.                                                        |
| `clickable`     | `boolean`                                    | `false`      | Gives rows a pointer, makes them focusable, and emits `rowClick`.                    |
| `v-model:sort`  | `TableSort`                                  | `-`          | The sorted column and its direction.                                                 |
| `manualSort`    | `boolean`                                    | `false`      | Skips sorting the `data`, which is already sorted, and only reports `sort`.          |
| `rowActions`    | `(row: T, index: number) => MenuItem[]` `MenuItem[][]` | `-` | The items of the actions menu of a row. Without items the cell is empty. |
| `actionsKey`    | `string`                                     | `actions`    | The `key` of the column that shows the actions menu.                                 |
| `actionsLabel`  | `string`                                     | `"Row actions"` | The accessible name of the actions menu and its button.                           |
| `actionsIcon`   | `string` `Component`                         | `i-lucide-ellipsis-vertical` | The icon of the actions button.                                      |
| `actionsButton` | `ButtonProps`                                | `-`          | Props for the actions button, such as `size`, `variant` and `color`.                 |
| `as`            | `string` `Component`                         | `div`        | The element or component of the wrapper.                                             |

### Slots

| Slot           | Description                                                                              |
| -------------- | ---------------------------------------------------------------------------------------- |
| `cell-<key>`   | The content of a cell, with `{ row, value, index, column }`. `row` has the type of the `data` rows and `value` the type of the field `<key>`. Defaults to the row value.  |
| `header-<key>` | The content of a column header, with `{ column }`. Defaults to its `label`.              |
| `empty`        | Replaces the `empty` text.                                                               |
| `loading`      | Replaces the spinner and the `loadingLabel`.                                             |
| `footer`       | Below the rows, outside the scroll area, such as for pagination.                         |

### Events

| Event      | Payload                                        | Description                                              |
| ---------- | ---------------------------------------------- | -------------------------------------------------------- |
| `rowClick` | `row: T, index: number, event: Event`        | A row was clicked or activated with the keyboard, when `clickable` is set. |

### TableColumn

| Field       | Type                    | Default | Description                                                                          |
| ----------- | ----------------------- | ------- | ------------------------------------------------------------------------------------ |
| `key`       | `string`                | required | The key of the value in each row. It also names the `cell-<key>` and `header-<key>` slots. |
| `label`     | `string`                | `-`     | The header text, also the label of the cell when the table is stacked.               |
| `align`     | `start` `center` `end`  | `start` | The text alignment; `start` and `end` follow the writing direction.                  |
| `sortable`  | `boolean`               | `false` | Turns the header into a button that sorts by this column.                            |
| `width`     | `string`                | `-`     | A CSS width of the column, such as `"8rem"`.                                         |
| `hideBelow` | `sm` `md` `lg` `xl`     | `-`     | Hides the column on screens narrower than this breakpoint.                           |
| `nowrap`    | `boolean`               | `false` | Keeps the text of the cells on one line.                                             |
| `searchable`| `boolean`               | `true`  | Whether the search of `useTableState` looks at this column. Set it to `false` for columns such as actions. |

### TableSort

| Field       | Type          | Description                  |
| ----------- | ------------- | ---------------------------- |
| `key`       | `string`      | The `key` of the sorted column. |
| `direction` | `asc` `desc`  | The sort direction.          |

## useTableState

```ts
const table = useTableState(source, options);
```

`source` is the rows: an array, a ref or a getter. The state is created on every call, so nothing is shared between components or between requests on a server.

Spread the three parts of `bind` on the components with `v-bind`. This connects the table, the filter bar and the pagination to the same state:

```vue
<script setup lang="ts">
import { useTableState, type TableColumn } from 'noofpi-ui';

const columns: TableColumn[] = [
  { key: 'name', label: 'Name', sortable: true },
  { key: 'email', label: 'Email' }
];

const table = useTableState(users, { columns, pageSize: 10 });
</script>

<template>
  <NFilterBar v-bind="table.bind.filterBar" />
  <NTable v-bind="table.bind.table" row-key="id" />
  <NPagination v-bind="table.bind.pagination" />
</template>
```

`bind.table` sets `columns`, `data`, `sort` and `empty` for you, so don't pass them again. See the [full example](#search-filters-and-pagination).

### Options

| Option       | Type                                          | Default        | Description                                                                                  |
| ------------ | --------------------------------------------- | -------------- | -------------------------------------------------------------------------------------------- |
| `columns`    | `TableColumn[]`                               | required       | The columns of the table. The sortable ones fill the sort menu, and the others are searched unless `searchable` is `false`. |
| `filters`    | `FilterBarFilter[]`                           | `[]`           | The filters of the filter bar.                                                               |
| `pageSize`   | `number` `Ref<number>`                        | `-`            | Rows per page. Without it the table is not paged. A ref lets the user change it.             |
| `searchKeys` | `string[]`                                    | the columns    | The fields the search looks at.                                                              |
| `searchText` | `(row) => string`                             | `-`            | Replaces `searchKeys`: the text of a row the search looks at, such as a name and an email together. |
| `match`      | `Record<string, (row, value) => boolean>`     | `-`            | A matcher for the filter with that key, instead of the built-in rule.                        |
| `filterFn`   | `(row, value: FilterBarValue) => boolean`     | `-`            | Replaces the search and every filter.                                                        |
| `manual`     | `boolean`                                     | `false`        | The rows are already filtered, sorted and paged, for example by a server, and are left as they are. |
| `total`      | `number` `Ref<number>` `() => number`         | the row count  | The number of rows over all the pages, with `manual`.                                        |
| `initial`    | `{ filter?: Partial<FilterBarValue>; page?: number }` | `-`    | The starting search, filters, sort and page.                                                 |
| `filter`     | `Ref<FilterBarValue>`                         | created        | Your own ref for the search, the filters and the sort.                                       |
| `page`       | `Ref<number>`                                 | created        | Your own ref for the current page.                                                           |
| `empty`      | `{ noData?: string; noResults?: string }`     | `"No data"` `"No results"` | The texts of `bind.table.empty`.                                         |

### Returns

| Name           | Type                                       | Description                                                                              |
| -------------- | ------------------------------------------ | ---------------------------------------------------------------------------------------- |
| `filter`       | `Ref<FilterBarValue>`                      | The search, the filters and the sort. Replace it, don't change it in place.              |
| `sort`         | `WritableComputedRef<TableSort \| undefined>` | The sorted column. It is the sort of `filter`.                                        |
| `page`         | `WritableComputedRef<number>`              | The current page, from 1 and always within the pages.                                    |
| `pageSize`     | `Ref<number>`                              | Rows per page, `0` when the table is not paged.                                          |
| `rows`         | `ComputedRef<T[]>`                         | The rows of the current page.                                                            |
| `filtered`     | `ComputedRef<T[]>`                         | Every row that matches, sorted, before paging.                                           |
| `total`        | `ComputedRef<number>`                      | The number of rows over all the pages.                                                   |
| `pageCount`    | `ComputedRef<number>`                      | The number of pages.                                                                     |
| `range`        | `ComputedRef<{ from, to }>`                | The rows shown, from 1. Both are `0` when there are none.                                |
| `active`       | `ComputedRef<boolean>`                     | A search or a filter is set. The sort does not count.                                    |
| `emptyKind`    | `ComputedRef<'none' \| 'no-data' \| 'no-results'>` | Why there are no rows. `"none"` when there are rows.                             |
| `query`        | `ComputedRef<TableQuery>`                  | `{ search, filters, sort, page, pageSize }`, for a server.                               |
| `reset()`      | `() => void`                               | Clears the search, the filters and the sort, and goes to page 1.                         |
| `clearFilters()` | `() => void`                             | Clears the search and the filters, and keeps the sort.                                   |
| `bind`         | `{ filterBar, table, pagination }`         | Props and listeners to spread with `v-bind` on `NFilterBar`, `NTable` and `NPagination`. |

The refs are plain: use `.value` in code, and destructure them (`const { range, total } = table`) to use them without `.value` in a template. `bind.filterBar`, `bind.table` and `bind.pagination` give a new object whenever their values change, so spread them as they are with `v-bind` and don't copy them once into a constant.

## Theming

Colors, padding and font size are CSS variables. Override them after the `noofpi-ui` import.

```css
:root {
  --n-table-py-md: 0.5rem;
}
```

| Variable                          | Description                                                           |
| --------------------------------- | --------------------------------------------------------------------- |
| `--n-table-px-{size}`             | Horizontal padding. `md` is `1rem`.                                   |
| `--n-table-py-{size}`             | Vertical padding. `md` is `0.625rem`.                                 |
| `--n-table-fs-{size}`             | Font size. `md` is `0.875rem`.                                        |
| `--n-table-bg`                    | Background. Default `#fff`, `--ui-neutral-900` in dark mode.          |
| `--n-table-fg`                    | Text color. Default `--ui-neutral-900`, `--ui-neutral-100` in dark mode. |
| `--n-table-border-{sm,md,lg}`     | Border color for each `border` strength. `sm` is `--ui-neutral-300`.  |
| `--n-table-bw-{sm,md,lg}`         | Border width for each `border` strength. Default `1px`.               |
| `--n-table-head-bg`               | Header background. Default `--ui-neutral-50`, `--ui-neutral-800` in dark mode. |
| `--n-table-head-fg`               | Header text color. Default `--ui-neutral-800`, `--ui-neutral-200` in dark mode. |
| `--n-table-muted`                 | Color of the empty and loading text. Default `--ui-neutral-500`.      |
| `--n-table-stripe`                | Background of the even rows with `striped`.                           |
| `--n-table-hover`                 | Background of the row under the pointer.                              |

`{size}` is one of `sm` `md` `md-lg` `lg`.

## CSS classes

Besides the variables, every part can be styled by its class with plain CSS after the `noofpi-ui` import. The component styles live in `@layer components`, so your unlayered CSS overrides them without `!important`.

- `.n-table`
- `.n-table-stacked`
- `.n-table-scroll`
- `.n-table-el`
- `.n-table-caption`
- `.n-table-thead`
- `.n-table-head`
- `.n-table-sort`
- `.n-table-sort-icon`
- `.n-table-tbody`
- `.n-table-row`
- `.n-table-cell`
- `.n-table-cell-content`
- `.n-table-status`
- `.n-table-status-content`
- `.n-table-spinner`
- `.n-spin`
- `.n-table-footer`

The state is exposed as attributes, so you can style it without extra classes.

| Attribute | Values |
| --- | --- |
| `data-size` | `md` `sm` `md-lg` `lg` |
| `data-border` | `sm` `md` `lg` `none` |
| `data-striped` | Present when set. |
| `data-hoverable` | Present when set. |
| `data-clickable` | Present when set. |
| `data-loading` | Present when set. |
| `data-limited` | Present when set. |
| `data-align` | `center` `end` |
| `data-hide-below` | `sm` `md` `lg` `xl` |
| `data-nowrap` | Present when set. |
| `data-active` | Present when set. |
| `data-label` | Present when set. |
