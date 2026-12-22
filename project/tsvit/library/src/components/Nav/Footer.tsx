import { TextLink } from '../TextLink';
import { cx, type Surface } from '../classes';
import { Logo } from './Logo';
import { surfaceClass } from './NavItem';
import styles from './Nav.module.css';

export interface FooterColumn {
  title: string;
  links: { label: string; href: string }[];
}

export interface FooterProps {
  columns: FooterColumn[];
  note?: string;
  logoSrc?: string;
  surface?: Surface;
}

export function Footer({ columns, note, logoSrc, surface = 'light' }: FooterProps) {
  return (
    <footer className={cx(surfaceClass(surface), styles.bar, styles.footer)}>
      <div className={styles.columns}>
        <Logo src={logoSrc} surface={surface} />
        {columns.map((column) => (
          <nav key={column.title} aria-label={column.title} className={styles.group}>
            <h2 className={cx(styles.title, 'tsvit-text-label-medium-semibold')}>{column.title}</h2>
            {column.links.map((link) => (
              <TextLink key={link.href} href={link.href} variant="neutral" surface={surface}>
                {link.label}
              </TextLink>
            ))}
          </nav>
        ))}
      </div>
      {note && <p className={cx(styles.note, 'tsvit-text-body-b4-regular')}>{note}</p>}
    </footer>
  );
}
