import { useTranslation } from 'react-i18next';

import { Analytics, i18Namespace } from '@/shared/config';
import { useAppSelector } from '@/shared/libs';
import { Card } from '@/shared/ui/Card';
import { Flex } from '@/shared/ui/Flex';
import { Text } from '@/shared/ui/Text';

import { getSpecializationId } from '@/entities/profile';
import { useGetLearnedQuestionsBySkillStatsQuery } from '@/entities/question';

import styles from './LearnedSkillsChart.module.css';
import { LearnedSkillsChartSkeleton } from './LearnedSkillsChart.skeleton';

const LEARNED_SKILLS_LIMIT = 6;

export const LearnedSkillsChart = () => {
	const { t } = useTranslation(i18Namespace.analytics);
	const specializationId = useAppSelector(getSpecializationId);

	const { data, isLoading } = useGetLearnedQuestionsBySkillStatsQuery(
		{ specializationId, limit: LEARNED_SKILLS_LIMIT },
		{ skip: !specializationId },
	);

	if (isLoading) {
		return <LearnedSkillsChartSkeleton />;
	}

	const stats = data?.data ?? [];

	return (
		<Card
			title={t(Analytics.LEARNED_SKILLS_TITLE)}
			withOutsideShadow
			className={styles.card}
			actionRoute="/analytics"
			actionDisabled
			isActionPositionBottom
		>
			{stats.length > 0 ? (
				<Flex className={styles.chart} justify="between" gap="16">
					{stats.map(({ id, skill, learnedPercentage }) => {
						const percent = Math.round(learnedPercentage);

						return (
							<Flex key={id} direction="column" align="center" gap="12" className={styles.column}>
								<Text variant="body2" color="black-800" maxRows={1}>
									{skill.title}
								</Text>
								<div className={styles.track}>
									<div className={styles.bar} style={{ height: `${learnedPercentage}%` }} />
								</div>
								<Text variant="body2" color="black-800" className={styles.value}>
									{percent}%
								</Text>
							</Flex>
						);
					})}
				</Flex>
			) : (
				<Text variant="body3" color="black-600">
					{t(Analytics.LEARNED_SKILLS_EMPTY)}
				</Text>
			)}
		</Card>
	);
};
