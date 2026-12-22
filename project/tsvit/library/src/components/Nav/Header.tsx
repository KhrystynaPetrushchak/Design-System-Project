import { IconButton } from '../IconButton';
import { cx, type Surface } from '../classes';
import { LanguageSwitch, type Language } from './LanguageSwitch';
import { Logo } from './Logo';
import { NavItem, surfaceClass } from './NavItem';
import styles from './Nav.module.css';

export interface NavLink {
  label: string;
  href: string;
  selected?: boolean;
}

export interface HeaderLabels {
  navigation: string;
  menu: string;
  search: string;
  saved: string;
  bag: string;
  language: string;
  home: string;
}

const english: HeaderLabels = {
  navigation: 'Main',
  menu: 'Open menu',
  search: 'Search',
  saved: 'Saved',
  bag: 'Bag',
  language: 'Language',
  home: 'home',
};

export interface HeaderProps {
  links: NavLink[];
  language: Language;
  onLanguageChange?: (value: Language) => void;
  onMenu?: () => void;
  onSearch?: () => void;
  onSaved?: () => void;
  onBag?: () => void;
  logoSrc?: string;
  homeHref?: string;
  surface?: Surface;
  labels?: Partial<HeaderLabels>;
}

/** Below 1024 wide the links move into the menu. */
export function Header({
  links,
  language,
  onLanguageChange,
  onMenu,
  onSearch,
  onSaved,
  onBag,
  logoSrc,
  homeHref = '/',
  surface = 'light',
  labels,
}: HeaderProps) {
  const text = { ...english, ...labels };
  const action = { variant: 'tertiary', surface } as const;
  return (
    <header className={cx(surfaceClass(surface), styles.bar, styles.header)}>
      <span className={styles.narrow}>
        <IconButton {...action} icon="menu" label={text.menu} onClick={onMenu} />
      </span>
      <a href={homeHref} className={styles.focusable} aria-label={`TSVIT, ${text.home}`}>
        <Logo src={logoSrc} surface={surface} />
      </a>
      <nav aria-label={text.navigation} className={styles.wide}>
        <ul className={cx(styles.list, styles.wide)}>
          {links.map((link) => (
            <li key={link.href}>
              <NavItem href={link.href} selected={link.selected ?? false} surface={surface}>
                {link.label}
              </NavItem>
            </li>
          ))}
        </ul>
      </nav>
      <div className={styles.actions}>
        <span className={styles.wide}>
          <LanguageSwitch
            value={language}
            size="small"
            surface={surface}
            label={text.language}
            {...(onLanguageChange && { onChange: onLanguageChange })}
          />
        </span>
        <IconButton {...action} icon="search" label={text.search} onClick={onSearch} />
        <span className={styles.wide}>
          <IconButton {...action} icon="heart" label={text.saved} onClick={onSaved} />
        </span>
        <IconButton {...action} icon="bag" label={text.bag} onClick={onBag} />
      </div>
    </header>
  );
}
