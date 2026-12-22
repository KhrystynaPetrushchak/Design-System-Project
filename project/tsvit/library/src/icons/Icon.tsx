import { iconPaths, type IconName } from './paths';

export interface IconProps {
  name: IconName;
  className?: string | undefined;
}

/** Decorative line icon. It takes the text colour and is hidden from screen readers. */
export function Icon({ name, className }: IconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      width="1em"
      height="1em"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden="true"
      focusable="false"
    >
      <path d={iconPaths[name]} />
    </svg>
  );
}
