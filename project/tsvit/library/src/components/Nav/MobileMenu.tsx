import { useEffect, useRef, type ReactNode } from 'react';
import { IconButton } from '../IconButton';
import { cx, type Surface } from '../classes';
import { LanguageSwitch, type Language } from './LanguageSwitch';
import { Logo } from './Logo';
import { surfaceClass } from './NavItem';
import styles from './Nav.module.css';

export interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
  /** MenuItem elements. */
  children: ReactNode;
  language: Language;
  onLanguageChange?: (value: Language) => void;
  logoSrc?: string;
  surface?: Surface;
  labels?: { menu?: string; close?: string; language?: string };
}

/** A modal dialog: focus stays inside, Escape closes it, focus returns to the opener. */
export function MobileMenu({
  open,
  onClose,
  children,
  language,
  onLanguageChange,
  logoSrc,
  surface = 'light',
  labels,
}: MobileMenuProps) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current;
    if (open && !dialog?.open) dialog?.showModal();
    if (!open && dialog?.open) dialog.close();
  }, [open]);
  return (
    <dialog
      ref={ref}
      aria-label={labels?.menu ?? 'Menu'}
      className={cx(surfaceClass(surface), styles.drawer)}
      onClose={onClose}
    >
      <div className={styles.top}>
        <Logo src={logoSrc} surface={surface} />
        <IconButton
          icon="close"
          label={labels?.close ?? 'Close menu'}
          variant="tertiary"
          surface={surface}
          onClick={onClose}
        />
      </div>
      <nav aria-label={labels?.menu ?? 'Menu'} className={cx(styles.list, styles.column)}>
        {children}
      </nav>
      <LanguageSwitch
        value={language}
        surface={surface}
        label={labels?.language ?? 'Language'}
        {...(onLanguageChange && { onChange: onLanguageChange })}
      />
    </dialog>
  );
}
