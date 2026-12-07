export type TableColumn<T> = {
  key: Extract<keyof T, string> | string;
  label?: string;
  sortable?: boolean;
  hidable?: boolean;
  sortingKey?: string;
  width?: number | string;
  minWidth?: number;
  maxWidth?: number;
  sortBy?: string;
  filterBy?: string;
  filterType?: 'text' | 'select' | 'date';
  options?: unknown[];
  textWrap?: boolean;
  expandable?: boolean;
  csvField?: string;
  sticky?: 'left' | 'right';
  defaultHidden?: boolean;
};

/**
 * Every word `<UiTable>` renders itself, so an application can pass its i18n.
 * Each key is optional; a missing one falls back to `DEFAULT_TABLE_LABELS`.
 * `showing` is a template: `{from}`, `{to}` and `{total}` are replaced.
 */
export type TableLabels = {
  search: string;
  refresh: string;
  downloadCsv: string;
  resizeColumn: string;
  toggleColumns: string;
  toggleRow: string;
  sortBy: string;
  sortAscending: string;
  sortDescending: string;
  rowsPerPage: string;
  rows: string;
  showing: string;
} & PaginationLabels;

/** The pager's icon-only buttons need words for screen readers. */
export type PaginationLabels = {
  firstPage: string;
  previousPage: string;
  nextPage: string;
  lastPage: string;
  page: string;
};

export const DEFAULT_PAGINATION_LABELS: PaginationLabels = {
  firstPage: 'First page',
  previousPage: 'Previous page',
  nextPage: 'Next page',
  lastPage: 'Last page',
  page: 'Page',
};

export const DEFAULT_TABLE_LABELS: TableLabels = {
  search: 'Search...',
  refresh: 'Refresh table',
  downloadCsv: 'Download CSV',
  resizeColumn: 'Drag to resize',
  toggleColumns: 'Toggle columns',
  toggleRow: 'Toggle row',
  sortBy: 'Sort by',
  sortAscending: 'Sort ascending',
  sortDescending: 'Sort descending',
  rowsPerPage: 'Rows per page',
  rows: 'Rows',
  showing: 'Showing {from} to {to} ({total} total)',
  ...DEFAULT_PAGINATION_LABELS,
};
