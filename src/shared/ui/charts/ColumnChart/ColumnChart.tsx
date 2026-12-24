import { useEffect, useState } from 'react';

import styles from './ColumnChart.module.css';

/**
 * Interface representing progress data by categories.
 * @property value - Progress value from 0 to 100.
 */
interface ProgressByCategoriesData {
	value: number;
}

/**
 * Props for the ColumnChart component.
 * @property progress - Object with the progress value.
 */
interface ColumnChartProps {
	progress: ProgressByCategoriesData;
}

/**
 * ColumnChart component displays progress as a vertical fill bar.
 * The bar height dynamically adjusts according to the progress value.
 *
 * @param progress - Progress object containing the value from 0 to 100.
 * @returns JSX.Element
 */
export const ColumnChart = ({ progress }: ColumnChartProps) => {
	const [barHeight, setBarHeight] = useState(0);
	const value = Math.min(Math.max(progress.value, 0), 100);

	useEffect(() => {
		setBarHeight(value);
	}, [value]);

	return (
		<div className={styles['column-chart-container']}>
			<div className={styles['column-chart']} style={{ height: `${barHeight}%` }} />
		</div>
	);
};
