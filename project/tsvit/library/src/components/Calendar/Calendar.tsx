import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { cx, type Size } from '../classes';
import { InlineButton } from '../Field/InlineButton';
import styles from './Calendar.module.css';
import { addDays, addMonths, monthWeeks, sameDay, startOfDay } from './date';
import { DayCell } from './DayCell';

export interface DateRange {
  start?: Date | undefined;
  end?: Date | undefined;
}

export interface CalendarProps {
  mode?: 'single' | 'range';
  selected?: Date;
  range?: DateRange;
  onSelect?: (date: Date) => void;
  onRangeChange?: (range: DateRange) => void;
  min?: Date;
  max?: Date;
  /** Used for month and day names. */
  locale?: string;
  size?: Size;
  previousLabel?: string;
  nextLabel?: string;
  /** Move focus to the current day when the calendar appears. */
  focusOnOpen?: boolean;
}

export function Calendar({
  mode = 'single',
  selected,
  range,
  onSelect,
  onRangeChange,
  min,
  max,
  locale = 'en-GB',
  size = 'medium',
  previousLabel = 'Previous month',
  nextLabel = 'Next month',
  focusOnOpen = false,
}: CalendarProps) {
  const today = startOfDay(new Date());
  const [focused, setFocused] = useState(() => startOfDay(selected ?? range?.start ?? today));
  const [innerRange, setInnerRange] = useState<DateRange>(range ?? {});
  const current = range ?? innerRange;
  const grid = useRef<HTMLTableElement>(null);
  const moveFocus = useRef(focusOnOpen);

  useEffect(() => {
    if (!moveFocus.current) return;
    grid.current?.querySelector<HTMLButtonElement>('button[tabindex="0"]')?.focus();
    moveFocus.current = false;
  }, [focused]);

  const disabled = (date: Date) =>
    (!!min && date < startOfDay(min)) || (!!max && date > startOfDay(max));

  const pick = (date: Date) => {
    setFocused(date);
    if (mode === 'single') return onSelect?.(date);
    const next =
      !current.start || current.end || date < current.start
        ? { start: date }
        : { start: current.start, end: date };
    setInnerRange(next);
    onRangeChange?.(next);
  };

  const onKeyDown = (event: KeyboardEvent) => {
    const weekday = (focused.getDay() + 6) % 7;
    const moves: Record<string, () => Date> = {
      ArrowLeft: () => addDays(focused, -1),
      ArrowRight: () => addDays(focused, 1),
      ArrowUp: () => addDays(focused, -7),
      ArrowDown: () => addDays(focused, 7),
      Home: () => addDays(focused, -weekday),
      End: () => addDays(focused, 6 - weekday),
      PageUp: () => addMonths(focused, -1),
      PageDown: () => addMonths(focused, 1),
    };
    const next = moves[event.key]?.();
    if (!next) return;
    event.preventDefault();
    moveFocus.current = true;
    setFocused(next);
  };

  const weeks = monthWeeks(focused);
  const title = new Intl.DateTimeFormat(locale, { month: 'long', year: 'numeric' }).format(focused);
  const weekday = new Intl.DateTimeFormat(locale, { weekday: 'short' });
  const full = new Intl.DateTimeFormat(locale, { dateStyle: 'full' });

  return (
    <div className={cx(styles.calendar, styles[size])}>
      <div className={styles.header}>
        <InlineButton
          icon="chevron-left"
          label={previousLabel}
          onClick={() => setFocused(addMonths(focused, -1))}
        />
        <span className="tsvit-text-body-b2-semibold" aria-live="polite">
          {title}
        </span>
        <InlineButton
          icon="chevron-right"
          label={nextLabel}
          onClick={() => setFocused(addMonths(focused, 1))}
        />
      </div>
      <table
        ref={grid}
        role="grid"
        aria-label={title}
        className={styles.grid}
        onKeyDown={onKeyDown}
      >
        <thead>
          <tr>
            {weeks[0]?.map((day) => (
              <th key={day.getDay()} scope="col" className="tsvit-text-body-b5-medium">
                {weekday.format(day).slice(0, 2)}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {weeks.map((week) => (
            <tr key={week[0]?.getTime()}>
              {week.map((day) => {
                const isStart = sameDay(day, current.start);
                const isEnd = sameDay(day, current.end);
                const chosen = mode === 'single' ? sameDay(day, selected) : isStart || isEnd;
                return (
                  <td key={day.getTime()} role="gridcell" aria-selected={chosen}>
                    <DayCell
                      day={day.getDate()}
                      label={full.format(day)}
                      size={size}
                      selected={chosen}
                      today={sameDay(day, today)}
                      outside={day.getMonth() !== focused.getMonth()}
                      inRange={
                        mode === 'range' &&
                        !!current.start &&
                        !!current.end &&
                        day > current.start &&
                        day < current.end
                      }
                      disabled={disabled(day)}
                      tabIndex={sameDay(day, focused) ? 0 : -1}
                      onClick={() => pick(day)}
                    />
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
