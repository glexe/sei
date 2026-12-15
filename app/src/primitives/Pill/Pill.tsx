import { cx } from '../../lib/cx/cx';
import styles from './Pill.module.css';
import type { Props } from './types';

export function Pill({ solid, children }: Props) {
  return <div class={cx(styles.pill, solid && styles.solid)}>{children}</div>;
}
