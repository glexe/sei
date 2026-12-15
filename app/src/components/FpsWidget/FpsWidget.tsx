import { cx } from '../../lib/cx/cx';
import { Pill } from '../../primitives/Pill/Pill';
import styles from './FpsWidget.module.css';
import { LEVELS } from './constants';
import { useFps } from './hooks';

export function FpsWidget() {
  const fps = useFps();
  if (fps === null) return null;
  const level = LEVELS.find(([, min]) => fps >= min)?.[0] ?? 'poor';
  return (
    <Pill solid>
      <span class={cx(styles.value, styles[level])}>{fps}</span>
      <span>FPS</span>
    </Pill>
  );
}
