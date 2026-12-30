import { DOCS_VERSIONS } from './useDocsVersion';

export interface DocsNavItem {
  title: string;
  slug: string;
  versions?: string[];
  /** ISO date (YYYY-MM-DD) the component was added; shows a "New" badge for NEW_DAYS. */
  added?: string;
}

/**
 * An item with `versions` is available in every listed version and in any
 * version released after the newest listed one (so new releases inherit it).
 */
export function isItemAvailable(item: DocsNavItem | undefined, version: string): boolean {
  if (!item?.versions?.length) return true;
  if (item.versions.includes(version)) return true;
  const order = DOCS_VERSIONS as readonly string[];
  const idx = order.indexOf(version);
  if (idx === -1) return false;
  const newestListed = Math.min(...item.versions.map(v => order.indexOf(v)).filter(i => i !== -1));
  return idx < newestListed;
}

export const NEW_DAYS = 30;

export function isNewItem(added: string | undefined, now: number): boolean {
  if (!added) return false;
  const age = now - new Date(`${added}T00:00:00Z`).getTime();
  return age < NEW_DAYS * 24 * 60 * 60 * 1000;
}

export interface DocsNavGroup {
  group: string;
  items: DocsNavItem[];
}

export const DOCS_NAV: DocsNavGroup[] = [
  {
    group: 'Getting Started',
    items: [
      { title: 'Introduction', slug: 'introduction' },
      { title: 'Installation', slug: 'installation' },
      { title: 'Theming', slug: 'theming' },
      {
        title: 'Config Provider',
        slug: 'config-provider',
        versions: ['v1.11.0'],
        added: '2026-12-03'
      },
      { title: 'Icons', slug: 'icons' }
    ]
  },
  {
    group: 'Components',
    items: [
      { title: 'Button', slug: 'components/button' },
      {
        title: 'Copy Button',
        slug: 'components/copy-button',
        versions: ['v1.8.0', 'v1.9.0'],
        added: '2026-11-23'
      },
      { title: 'Badge', slug: 'components/badge' },
      {
        title: 'Status Badge',
        slug: 'components/status-badge',
        versions: ['v1.20.0'],
        added: '2026-12-21'
      },
      {
        title: 'Label',
        slug: 'components/label',
        versions: ['v1.14.0'],
        added: '2026-12-10'
      },
      {
        title: 'Title',
        slug: 'components/title',
        versions: ['v1.21.0'],
        added: '2026-12-21'
      },
      {
        title: 'Brand',
        slug: 'components/brand',
        versions: ['v1.27.0'],
        added: '2026-12-27'
      },
      { title: 'Chip', slug: 'components/chip' },
      {
        title: 'Status Icon',
        slug: 'components/status-icon',
        versions: ['v1.19.0'],
        added: '2026-12-20'
      },
      { title: 'Avatar', slug: 'components/avatar' },
      { title: 'User', slug: 'components/user' },
      {
        title: 'User Menu',
        slug: 'components/user-menu',
        versions: ['v1.18.0'],
        added: '2026-12-18'
      },
      { title: 'Progress', slug: 'components/progress' },
      { title: 'Card & Stat', slug: 'components/card' },
      { title: 'Data List', slug: 'components/data-list' },
      {
        title: 'Key Value',
        slug: 'components/key-value',
        versions: ['v1.22.0'],
        added: '2026-12-22'
      },
      {
        title: 'Overflow List',
        slug: 'components/overflow-list',
        versions: ['v1.22.0'],
        added: '2026-12-22'
      },
      {
        title: 'Date Time',
        slug: 'components/date-time',
        versions: ['v1.20.0'],
        added: '2026-12-21'
      },
      {
        title: 'Country',
        slug: 'components/country',
        versions: ['v1.20.0'],
        added: '2026-12-21'
      },
      {
        title: 'Kbd',
        slug: 'components/kbd',
        versions: ['v1.20.0'],
        added: '2026-12-21'
      },
      {
        title: 'Code Block',
        slug: 'components/code-block',
        versions: ['v1.20.0'],
        added: '2026-12-21'
      },
      { title: 'Marquee', slug: 'components/marquee' },
      {
        title: 'Carousel',
        slug: 'components/carousel',
        versions: ['v1.8.0', 'v1.9.0'],
        added: '2026-11-23'
      },
      {
        title: 'Timeline',
        slug: 'components/timeline',
        versions: ['v1.8.0', 'v1.9.0'],
        added: '2026-11-23'
      },
      {
        title: 'Separator',
        slug: 'components/separator',
        versions: ['v1.8.0', 'v1.9.0'],
        added: '2026-11-23'
      },
      {
        title: 'QR Code',
        slug: 'components/qr-code',
        versions: ['v1.9.0'],
        added: '2026-11-27'
      },
      {
        title: 'Chat',
        slug: 'components/chat',
        versions: ['v1.9.0'],
        added: '2026-11-27'
      },
      {
        title: 'Empty State',
        slug: 'components/empty-state',
        versions: [
          'v1.1.0',
          'v1.2.0',
          'v1.3.0',
          'v1.4.0',
          'v1.4.1',
          'v1.5.0',
          'v1.6.0',
          'v1.7.0',
          'v1.8.0',
          'v1.9.0'
        ]
      },
      {
        title: 'Theme Picker',
        slug: 'components/theme-picker',
        versions: ['v2.0.0'],
        added: '2026-12-30'
      },
      {
        title: 'Color Mode Picker',
        slug: 'components/color-mode-picker',
        versions: ['v2.0.0'],
        added: '2026-12-30'
      }
    ]
  },
  {
    group: 'Layout',
    items: [
      { title: 'Page Header', slug: 'layout/page-header' },
      { title: 'Hero Page', slug: 'layout/hero-page' },
      {
        title: 'Section',
        slug: 'layout/section',
        versions: ['v1.13.0'],
        added: '2026-12-08'
      },
      { title: 'Header', slug: 'layout/header' },
      { title: 'Footer', slug: 'layout/footer' },
      { title: 'Dashboard & Sidebar', slug: 'layout/dashboard' },
      {
        title: 'Splitter',
        slug: 'layout/splitter',
        versions: ['v1.20.0'],
        added: '2026-12-21'
      },
      {
        title: 'Sticky',
        slug: 'layout/sticky',
        versions: ['v1.22.0'],
        added: '2026-12-22'
      },
      {
        title: 'Flex',
        slug: 'layout/flex',
        versions: ['v1.17.0'],
        added: '2026-12-15'
      },
      {
        title: 'Grid',
        slug: 'layout/grid',
        versions: ['v1.17.0'],
        added: '2026-12-15'
      },
      {
        title: 'Inbox',
        slug: 'layout/inbox',
        versions: ['v1.9.0'],
        added: '2026-11-27'
      }
    ]
  },
  {
    group: 'Backgrounds',
    items: [
      {
        title: 'Blobs',
        slug: 'backgrounds/blobs',
        versions: ['v1.8.0', 'v1.9.0'],
        added: '2026-11-23'
      },
      {
        title: 'Shapes',
        slug: 'backgrounds/shapes',
        versions: ['v1.8.0', 'v1.9.0'],
        added: '2026-11-23'
      },
      {
        title: 'Glow',
        slug: 'backgrounds/glow',
        versions: ['v1.13.0'],
        added: '2026-12-08'
      }
    ]
  },
  {
    group: 'Scroll Effects',
    items: [
      {
        title: 'Scroll Reveal',
        slug: 'scroll/reveal',
        versions: ['v1.13.0'],
        added: '2026-12-08'
      },
      {
        title: 'Scroll Stack',
        slug: 'scroll/stack',
        versions: ['v1.13.0'],
        added: '2026-12-08'
      },
      {
        title: 'Scroll Background',
        slug: 'scroll/background',
        versions: ['v1.13.0'],
        added: '2026-12-08'
      },
      {
        title: 'Parallax',
        slug: 'scroll/parallax',
        versions: ['v1.13.0'],
        added: '2026-12-08'
      },
      {
        title: 'Scroll Steps',
        slug: 'scroll/steps',
        versions: ['v1.13.0'],
        added: '2026-12-08'
      }
    ]
  },
  {
    group: 'Data',
    items: [
      { title: 'Table', slug: 'data/table' },
      {
        title: 'Chart',
        slug: 'data/chart',
        versions: ['v1.23.0'],
        added: '2026-12-23'
      },
      {
        title: 'File Explorer',
        slug: 'data/file-explorer',
        versions: ['v1.4.0', 'v1.4.1', 'v1.5.0', 'v1.6.0', 'v1.7.0', 'v1.8.0', 'v1.9.0'],
        added: '2026-11-19'
      },
      {
        title: 'Kanban',
        slug: 'data/kanban',
        versions: ['v1.9.0'],
        added: '2026-11-27'
      },
      {
        title: 'Filter Bar',
        slug: 'data/filter-bar',
        versions: ['v1.9.0'],
        added: '2026-11-27'
      },
      {
        title: 'Infinite Scroll',
        slug: 'data/infinite-scroll',
        versions: ['v1.9.0'],
        added: '2026-11-27'
      }
    ]
  },
  {
    group: 'Forms',
    items: [
      { title: 'Form', slug: 'forms/form' },
      { title: 'Form Field & Input', slug: 'forms/input' },
      {
        title: 'Secret Input',
        slug: 'forms/secret-input',
        versions: ['v1.22.0'],
        added: '2026-12-22'
      },
      {
        title: 'Textarea',
        slug: 'forms/textarea',
        versions: ['v1.8.0', 'v1.9.0'],
        added: '2026-11-23'
      },
      {
        title: 'Tags Input',
        slug: 'forms/tags-input',
        versions: ['v1.8.0', 'v1.9.0'],
        added: '2026-11-23'
      },
      { title: 'Number Input', slug: 'forms/number-input' },
      {
        title: 'Phone Input',
        slug: 'forms/phone-input',
        versions: ['v2.0.0'],
        added: '2026-12-30'
      },
      { title: 'Pin Input', slug: 'forms/pin-input' },
      { title: 'Checkbox', slug: 'forms/checkbox' },
      { title: 'Check Button', slug: 'forms/check-button' },
      {
        title: 'Toggle Group',
        slug: 'forms/toggle-group',
        versions: ['v1.8.0', 'v1.9.0'],
        added: '2026-11-23'
      },
      { title: 'Switch', slug: 'forms/switch' },
      { title: 'Slider', slug: 'forms/slider' },
      {
        title: 'Rating',
        slug: 'forms/rating',
        versions: ['v1.8.0', 'v1.9.0'],
        added: '2026-11-23'
      },
      {
        title: 'Field Array',
        slug: 'forms/field-array',
        versions: ['v1.9.0'],
        added: '2026-11-27'
      },
      { title: 'Checkbox & Radio Group', slug: 'forms/groups' },
      { title: 'Select', slug: 'forms/select' },
      { title: 'Combobox', slug: 'forms/combobox' },
      { title: 'Calendar', slug: 'forms/calendar' },
      { title: 'Date Picker', slug: 'forms/date-picker' },
      {
        title: 'Date Time Picker',
        slug: 'forms/date-time-picker',
        versions: ['v1.9.0'],
        added: '2026-11-27'
      },
      {
        title: 'Color Picker',
        slug: 'forms/color-picker',
        versions: ['v1.8.0', 'v1.9.0'],
        added: '2026-11-23'
      },
      { title: 'Auth Form', slug: 'forms/auth-form' },
      {
        title: 'File Upload',
        slug: 'forms/file-upload',
        versions: [
          'v1.1.0',
          'v1.2.0',
          'v1.3.0',
          'v1.4.0',
          'v1.4.1',
          'v1.5.0',
          'v1.6.0',
          'v1.7.0',
          'v1.8.0',
          'v1.9.0'
        ]
      },
      {
        title: 'Avatar Upload',
        slug: 'forms/avatar-upload',
        versions: ['v1.18.0'],
        added: '2026-12-18'
      }
    ]
  },
  {
    group: 'Navigation',
    items: [
      { title: 'Menu', slug: 'navigation/menu' },
      {
        title: 'Context Menu',
        slug: 'navigation/context-menu',
        versions: ['v1.4.0', 'v1.4.1', 'v1.5.0', 'v1.6.0', 'v1.7.0', 'v1.8.0', 'v1.9.0'],
        added: '2026-11-19'
      },
      {
        title: 'Tree',
        slug: 'navigation/tree',
        versions: ['v1.4.0', 'v1.4.1', 'v1.5.0', 'v1.6.0', 'v1.7.0', 'v1.8.0', 'v1.9.0'],
        added: '2026-11-19'
      },
      { title: 'Tabs', slug: 'navigation/tabs' },
      { title: 'Breadcrumb', slug: 'navigation/breadcrumb' },
      { title: 'Stepper', slug: 'navigation/stepper' },
      { title: 'Pagination', slug: 'navigation/pagination' },
      { title: 'Accordion', slug: 'navigation/accordion' },
      {
        title: 'Collapsible',
        slug: 'navigation/collapsible',
        versions: ['v1.8.0', 'v1.9.0'],
        added: '2026-11-23'
      },
      {
        title: 'Command Palette',
        slug: 'navigation/command-palette',
        versions: [
          'v1.1.0',
          'v1.2.0',
          'v1.3.0',
          'v1.4.0',
          'v1.4.1',
          'v1.5.0',
          'v1.6.0',
          'v1.7.0',
          'v1.8.0',
          'v1.9.0'
        ]
      }
    ]
  },
  {
    group: 'Feedback',
    items: [
      { title: 'Toast', slug: 'feedback/toast' },
      { title: 'Alert', slug: 'feedback/alert' },
      {
        title: 'Banner',
        slug: 'feedback/banner',
        versions: ['v1.9.0'],
        added: '2026-11-27'
      },
      { title: 'Skeleton', slug: 'feedback/skeleton' },
      { title: 'Dialog', slug: 'feedback/dialog' },
      {
        title: 'Lightbox',
        slug: 'feedback/lightbox',
        versions: ['v2.0.0'],
        added: '2026-12-30'
      },
      {
        title: 'Confirm',
        slug: 'feedback/confirm',
        versions: ['v1.19.0'],
        added: '2026-12-20'
      },
      {
        title: 'Notice',
        slug: 'feedback/notice',
        versions: ['v1.26.0'],
        added: '2026-12-26'
      },
      { title: 'Drawer', slug: 'feedback/drawer' },
      {
        title: 'Tooltip',
        slug: 'feedback/tooltip',
        versions: [
          'v1.1.0',
          'v1.2.0',
          'v1.3.0',
          'v1.4.0',
          'v1.4.1',
          'v1.5.0',
          'v1.6.0',
          'v1.7.0',
          'v1.8.0',
          'v1.9.0'
        ]
      },
      {
        title: 'Popover',
        slug: 'feedback/popover',
        versions: ['v1.4.0', 'v1.4.1', 'v1.5.0', 'v1.6.0', 'v1.7.0', 'v1.8.0', 'v1.9.0'],
        added: '2026-11-19'
      },
      { title: 'Scroll To Top', slug: 'feedback/scroll-to-top' },
      {
        title: 'Tour',
        slug: 'feedback/tour',
        versions: ['v1.20.0'],
        added: '2026-12-21'
      },
      {
        title: 'Accessibility',
        slug: 'feedback/accessibility',
        versions: ['v1.7.0', 'v1.8.0', 'v1.9.0'],
        added: '2026-11-23'
      },
      { title: 'Loading Indicator', slug: 'feedback/loading-indicator' }
    ]
  },
  {
    group: 'More',
    items: [{ title: 'Development', slug: 'development' }]
  }
];
