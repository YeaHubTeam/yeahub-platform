import { CardSkeleton } from '@/shared/ui/Card';
import { Flex } from '@/shared/ui/Flex';

import { SkillStatItemSkeleton } from '../SkillStatItem/SkillStatItem.skeleton';

import { SkillStatListProps } from './SkillStatList';
import styles from './SkillStatList.module.css';

export const SkillStatListSkeleton = ({ className }: SkillStatListProps) => {
	return (
		<CardSkeleton className={className} title="title">
			<Flex justify="start" gap="4" className={styles.itemsGroup}>
				{[...Array(4)].map((_, i) => (
					<SkillStatItemSkeleton key={i} />
				))}
			</Flex>
		</CardSkeleton>
	);
};
