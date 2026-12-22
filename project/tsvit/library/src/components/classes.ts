export const cx = (...names: (string | false | undefined)[]) => names.filter(Boolean).join(' ');

export type Size = 'small' | 'medium' | 'large';
export type Variant = 'primary' | 'secondary' | 'tertiary';
export type Surface = 'light' | 'wine';
