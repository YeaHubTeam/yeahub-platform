import { Card } from '@/shared/ui/Card';
import { Flex } from '@/shared/ui/Flex';
import { ProgressBar } from '@/shared/ui/ProgressBar';
import { Text } from '@/shared/ui/Text';

import { TopStat } from '@/entities/question';

import { getColorByAnswerCount } from '../../model/helpers/getColorByAnswerCount';

import styles from './MostDifficultQuestionItem.module.css';

interface MostDifficultQuestionItemProps {
	stat: TopStat;
}

export const MostDifficultQuestionItem = ({ stat }: MostDifficultQuestionItemProps) => {
	return (
		<Card withOutsideShadow size="small" className={styles.card}>
			<Flex direction="column" gap="8">
				<Flex justify="between" align="center" gap="8">
					<Text variant="body3-accent" className={styles.title}>
						{stat.title}
					</Text>
					<Text variant="body3-accent">{stat.stat}%</Text>
				</Flex>

				<ProgressBar
					className={styles.progress}
					currentCount={stat.stat}
					totalCount={100}
					variant="medium"
					color={getColorByAnswerCount(stat.answersCount)}
				/>
			</Flex>
		</Card>
	);
};
