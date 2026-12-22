import { Icon } from '../../icons/Icon';
import { cx } from '../classes';
import styles from './Commerce.module.css';

export type StepState = 'upcoming' | 'current' | 'complete' | 'error';

export interface CheckoutStepProps {
  number: number;
  label: string;
  state?: StepState;
  /** Lets the user go back to a finished or failed step. */
  onClick?: () => void;
  stateLabels?: { complete?: string; error?: string };
}

export function CheckoutStep({
  number,
  label,
  state = 'upcoming',
  onClick,
  stateLabels,
}: CheckoutStepProps) {
  const className = cx(styles.step, styles[state === 'error' ? 'failed' : state]);
  const content = (
    <>
      <span aria-hidden="true" className={cx(styles.marker, 'tsvit-text-label-small-medium')}>
        {state === 'complete' ? (
          <Icon name="check" />
        ) : state === 'error' ? (
          <Icon name="alert" />
        ) : (
          number
        )}
      </span>
      <span className="tsvit-text-body-b3-medium">{label}</span>
      {(state === 'complete' || state === 'error') && (
        <span className="tsvit-visually-hidden">
          , {stateLabels?.[state] ?? (state === 'complete' ? 'done' : 'needs attention')}
        </span>
      )}
    </>
  );
  return onClick ? (
    <button type="button" className={cx(className, styles.focusable)} onClick={onClick}>
      {content}
    </button>
  ) : (
    <span className={className}>{content}</span>
  );
}

export interface CheckoutStepperProps {
  steps: string[];
  /** Number of the current step, from 1. */
  current: number;
  /** Number of a step with a problem. */
  error?: number;
  onStepClick?: (step: number) => void;
  label?: string;
}

export function CheckoutStepper({
  steps,
  current,
  error,
  onStepClick,
  label = 'Checkout',
}: CheckoutStepperProps) {
  return (
    <ol aria-label={label} className={styles.stepper}>
      {steps.map((step, index) => {
        const number = index + 1;
        const state: StepState =
          number === error
            ? 'error'
            : number === current
              ? 'current'
              : number < current
                ? 'complete'
                : 'upcoming';
        const back = onStepClick && (state === 'complete' || state === 'error');
        return (
          <li key={step} aria-current={number === current ? 'step' : undefined}>
            <CheckoutStep
              number={number}
              label={step}
              state={state}
              {...(back && { onClick: () => onStepClick(number) })}
            />
          </li>
        );
      })}
    </ol>
  );
}
