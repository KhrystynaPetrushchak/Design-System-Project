import { useId, useState, type ReactNode } from 'react';
import { Icon } from '../../icons/Icon';
import { cx, type Size, type Surface } from '../classes';
import { surfaceClass } from './surface';
import styles from './Content.module.css';

const text = {
  small: 'tsvit-text-body-b4-medium',
  medium: 'tsvit-text-body-b3-medium',
  large: 'tsvit-text-body-b2-medium',
};

export interface AccordionItemProps {
  title: string;
  children: ReactNode;
  defaultOpen?: boolean;
  disabled?: boolean;
  size?: Size;
  surface?: Surface;
  headingLevel?: 2 | 3 | 4;
}

export function AccordionItem({
  title,
  children,
  defaultOpen = false,
  disabled = false,
  size = 'medium',
  surface = 'light',
  headingLevel = 3,
}: AccordionItemProps) {
  const [open, setOpen] = useState(defaultOpen);
  const id = useId();
  const Heading = `h${headingLevel}` as const;
  return (
    <div className={cx(surfaceClass(surface), styles.accItem)}>
      <Heading>
        <button
          id={`${id}-button`}
          type="button"
          className={cx(styles.trigger, text[size])}
          aria-expanded={open}
          aria-controls={`${id}-panel`}
          disabled={disabled}
          onClick={() => setOpen(!open)}
        >
          {title}
          <Icon name={open ? 'chevron-up' : 'chevron-down'} />
        </button>
      </Heading>
      <div
        id={`${id}-panel`}
        role="region"
        aria-labelledby={`${id}-button`}
        hidden={!open}
        className={cx(styles.accBody, 'tsvit-text-body-b4-regular')}
      >
        {children}
      </div>
    </div>
  );
}

export interface AccordionProps {
  items: AccordionItemProps[];
  size?: Size;
  surface?: Surface;
}

export function Accordion({ items, size = 'medium', surface = 'light' }: AccordionProps) {
  return (
    <div className={cx(surfaceClass(surface), styles.accordion)}>
      {items.map((item) => (
        <AccordionItem key={item.title} size={size} surface={surface} {...item} />
      ))}
    </div>
  );
}
