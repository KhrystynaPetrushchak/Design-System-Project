import { cx, type Surface } from '../classes';
import { surfaceClass } from './NavItem';
import styles from './Nav.module.css';

export type Language = 'uk' | 'en';

const options = [
  { value: 'uk', short: 'UA', name: 'Українська' },
  { value: 'en', short: 'EN', name: 'English' },
] as const;

export interface LanguageSwitchProps {
  value: Language;
  onChange?: (value: Language) => void;
  size?: 'small' | 'medium';
  surface?: Surface;
  /** Name of the group, in the page language. */
  label?: string;
}

export function LanguageSwitch({
  value,
  onChange,
  size = 'medium',
  surface = 'light',
  label = 'Language',
}: LanguageSwitchProps) {
  return (
    <div role="group" aria-label={label} className={cx(surfaceClass(surface), styles.language)}>
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          lang={option.value}
          aria-pressed={value === option.value}
          className={cx(
            styles.item,
            styles.option,
            styles.small,
            `tsvit-text-label-${size}-medium`,
          )}
          onClick={() => onChange?.(option.value)}
        >
          <span>{option.short}</span>
          <span className="tsvit-visually-hidden">, {option.name}</span>
        </button>
      ))}
    </div>
  );
}
