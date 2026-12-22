import { useState, type CSSProperties } from 'react';
import { cx, type Size, type Surface } from '../classes';
import styles from './Slider.module.css';

export interface SliderProps {
  label: string;
  min?: number;
  max?: number;
  step?: number;
  /** One number, or two for a range. */
  value?: number | [number, number];
  defaultValue?: number | [number, number];
  onChange?: (value: number | [number, number]) => void;
  /** Turns a number into text, for example "1200 UAH". */
  formatValue?: (value: number) => string;
  disabled?: boolean;
  size?: Size;
  surface?: Surface;
  /** Names of the two ends of a range. */
  endLabels?: [string, string];
}

export function Slider({
  label,
  min = 0,
  max = 100,
  step = 1,
  value,
  defaultValue = 50,
  onChange,
  formatValue = String,
  disabled,
  size = 'medium',
  surface = 'light',
  endLabels = ['minimum', 'maximum'],
}: SliderProps) {
  const [inner, setInner] = useState(value ?? defaultValue);
  const current = value ?? inner;
  const range = Array.isArray(current);
  const values = range ? current : [current];
  const percent = (n: number) => `${((n - min) / (max - min || 1)) * 100}%`;
  const change = (index: number, next: number) => {
    const result: number | [number, number] = !range
      ? next
      : index === 0
        ? [Math.min(next, values[1] as number), values[1] as number]
        : [values[0] as number, Math.max(next, values[0] as number)];
    setInner(result);
    onChange?.(result);
  };
  return (
    <div className={cx(styles.slider, styles[size], styles[surface], disabled && styles.disabled)}>
      <div
        className={styles.track}
        style={
          {
            '--from': range ? percent(values[0] as number) : '0%',
            '--to': percent(values[values.length - 1] as number),
          } as CSSProperties
        }
      >
        {values.map((n, index) => (
          <input
            key={index}
            type="range"
            className={styles.input}
            min={min}
            max={max}
            step={step}
            value={n}
            disabled={disabled}
            aria-label={range ? `${label}, ${endLabels[index]}` : label}
            aria-valuetext={formatValue(n)}
            onChange={(event) => change(index, Number(event.target.value))}
          />
        ))}
      </div>
      <output className="tsvit-text-body-b5-regular">{values.map(formatValue).join(' – ')}</output>
    </div>
  );
}
