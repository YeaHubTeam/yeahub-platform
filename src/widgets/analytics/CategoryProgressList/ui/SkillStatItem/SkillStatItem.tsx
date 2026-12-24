import { ColumnChart } from '@/shared/ui/charts';
import { Flex } from '@/shared/ui/Flex';
import { Text } from '@/shared/ui/Text';

import { ProgressByCategoriesData } from '@/entities/question';

import styles from './SkillStatItem.module.css';

interface SkillStatItemProps {
	progressData: ProgressByCategoriesData;
}

export const SkillStatItem = ({ progressData }: SkillStatItemProps) => {
	const { category, value } = progressData;

	return (
		<Flex direction="column" align="center" gap="4">
			<Text variant="body2" color="black-800">
				{category}
			</Text>
			<ColumnChart progress={progressData} />
			<Flex className={styles['value-container']}>
				<Text variant="body2" color="black-800">
					{value}%
				</Text>
			</Flex>
		</Flex>
	);
};
