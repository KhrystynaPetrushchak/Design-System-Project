import { cx, type Surface } from '../classes';
import { surfaceClass } from './surface';
import styles from './Content.module.css';

export interface OrderStepsProps {
  steps: { title: string; text: string }[];
  surface?: Surface;
}

export function OrderSteps({ steps, surface = 'light' }: OrderStepsProps) {
  return (
    <ol className={cx(surfaceClass(surface), styles.steps)}>
      {steps.map((step, index) => (
        <li key={step.title}>
          <span aria-hidden="true" className="tsvit-text-heading-h2-light">
            {String(index + 1).padStart(2, '0')}
          </span>
          <h3 className="tsvit-text-heading-h5-semibold">{step.title}</h3>
          <p className="tsvit-text-body-b3-regular">{step.text}</p>
        </li>
      ))}
    </ol>
  );
}
