import { useScreenSize } from '@/shared/libs';
import { CardSkeleton } from '@/shared/ui/Card';
import { Flex } from '@/shared/ui/Flex';

import { MostDifficultQuestionItemSkeleton } from '../MostDifficultQuestionItem/MostDifficultQuestionItem.skeleton';

import styles from './MostDifficultQuestionsWidget.module.css';

export const MostDifficultQuestionsWidgetSkeleton = () => {
	const { isMobile } = useScreenSize();
	return (
		<CardSkeleton
			actionRoute="actionRoute"
			title="title"
			isActionPositionBottom
			className={styles.card}
		>
			<Flex componentType="ul" direction="column" gap="12">
				{[...Array(isMobile ? 3 : 6)].map((_, index) => (
					<li key={index}>
						<MostDifficultQuestionItemSkeleton />
					</li>
				))}
			</Flex>
		</CardSkeleton>
	);
};
