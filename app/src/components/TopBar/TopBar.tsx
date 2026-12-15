import { cx } from '../../lib/cx/cx';
import { Clock } from '../Clock/Clock';
import { FpsWidget } from '../FpsWidget/FpsWidget';
import { WeatherWidget } from '../WeatherWidget/WeatherWidget';
import styles from './TopBar.module.css';
import type { Props } from './types';

export function TopBar(props: Props) {
  const { weatherPlace, temperatureUnit, clockFormat, showWeekday, showDate } = props;
  const { showFps, faded, hidden } = props;
  const item = cx(styles.item, faded && styles.faded, hidden && styles.hidden);
  return (
    <header class={styles.topBar}>
      {showFps ? (
        <FpsWidget />
      ) : (
        <div class={item}>
          <WeatherWidget place={weatherPlace} unit={temperatureUnit} />
        </div>
      )}
      <div class={cx(item, styles.right)}>
        <Clock format={clockFormat} showWeekday={showWeekday} showDate={showDate} />
      </div>
    </header>
  );
}
