// Path data exported from the Icon/* components in Figma (24 x 24, stroke 1.5).
export const iconPaths = {
  'arrow-right': 'M4 12H20M14 18L20 12L14 6',
  heart:
    'M12 20C6 16 3 12.5 3 9C3 6.5 5 4.5 7.5 4.5C9.5 4.5 11 5.7 12 7.2C13 5.7 14.5 4.5 16.5 4.5C19 4.5 21 6.5 21 9C21 12.5 18 16 12 20Z',
  bag: 'M9 8V7C9 5.3 10.3 4 12 4C13.7 4 15 5.3 15 7V8M5 8H19L18 21H6L5 8Z',
  plus: 'M12 5V19M5 12H19',
  minus: 'M5 12H19',
  close: 'M6 6L18 18M18 6L6 18',
  menu: 'M4 7H20M4 12H20M4 17H20',
  search:
    'M16 16L21 21M11 18C14.9 18 18 14.9 18 11C18 7.1 14.9 4 11 4C7.1 4 4 7.1 4 11C4 14.9 7.1 18 11 18Z',
  user: 'M4 21C4.5 17 8 15 12 15C16 15 19.5 17 20 21M12 12C14.2 12 16 10.2 16 8C16 5.8 14.2 4 12 4C9.8 4 8 5.8 8 8C8 10.2 9.8 12 12 12Z',
  'chevron-down': 'M6 9L12 15L18 9',
  'chevron-left': 'M15 6L9 12L15 18',
  'chevron-right': 'M9 6L15 12L9 18',
  'chevron-up': 'M6 15L12 9L18 15',
  check: 'M5 12.5L10 17.5L19 7',
  spinner: 'M12 3C16.97 3 21 7.03 21 12C21 16.97 16.97 21 12 21',
  eye: 'M2 12C4.5 7.5 8 5.5 12 5.5C16 5.5 19.5 7.5 22 12C19.5 16.5 16 18.5 12 18.5C8 18.5 4.5 16.5 2 12ZM12 15C13.7 15 15 13.7 15 12C15 10.3 13.7 9 12 9C10.3 9 9 10.3 9 12C9 13.7 10.3 15 12 15Z',
  'eye-off':
    'M4 4L20 20M2 12C4.5 7.5 8 5.5 12 5.5C16 5.5 19.5 7.5 22 12C19.5 16.5 16 18.5 12 18.5C8 18.5 4.5 16.5 2 12Z',
  calendar: 'M4 10H20M8 3V7M16 3V7M4 6H20V20H4V6Z',
  upload: 'M12 16V5M17 10L12 5L7 10M4 19H20',
  file: 'M18 7L14 3H6V21H18V7ZM14 3V7H18',
  alert: 'M12 10V14M12 17V17.5M12 4L21 20H3L12 4Z',
  home: 'M4 11L12 4L20 11M6 10V20H18V10',
  image: 'M4 16L9 11L13 15L16 12L20 16M4 4H20V20H4V4Z',
} as const;

export type IconName = keyof typeof iconPaths;
export const iconNames = Object.keys(iconPaths) as IconName[];
