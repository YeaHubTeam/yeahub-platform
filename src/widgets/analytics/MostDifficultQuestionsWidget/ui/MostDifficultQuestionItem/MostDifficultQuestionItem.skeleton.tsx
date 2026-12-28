import { useScreenSize } from '@/shared/libs';
import { Card } from '@/shared/ui/Card';
import { Flex } from '@/shared/ui/Flex';
import { ProgressBarSkeleton } from '@/shared/ui/ProgressBar';
import { TextSkeleton } from '@/shared/ui/Text';

import styles from './MostDifficultQuestionItem.module.css';

export const MostDifficultQuestionItemSkeleton = () => {
	const { isMobile, isTablet } = useScreenSize();
	const titleWidth = isMobile ? 245 : isTablet ? 237 : 332;

	return (
		<Card withOutsideShadow size="small" className={styles.card}>
			<Flex direction="column" gap="8">
				<Flex justify="between" align="center" gap="8">
					<TextSkeleton variant="body3-accent" width={titleWidth} />
					<TextSkeleton variant="body3-accent" width={34} />
				</Flex>

				<ProgressBarSkeleton variant="medium" currentCount={0} totalCount={0} />
			</Flex>
		</Card>
	);
};
