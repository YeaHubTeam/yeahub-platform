import { CardSkeleton } from '@/shared/ui/Card';

import styles from './LearnedSkillsChart.module.css';

export const LearnedSkillsChartSkeleton = () => {
	return (
		<CardSkeleton title="title" withOutsideShadow>
			<div className={styles.chart} />
		</CardSkeleton>
	);
};
