import classNames from 'classnames';

import { CardSkeleton } from '@/shared/ui/Card';
import { Flex } from '@/shared/ui/Flex';
import { Skeleton } from '@/shared/ui/Skeleton';

import styles from './GeneralProgressWidget.module.css';

interface GeneralProgressWidgetSkeletonProps {
	className?: string;
}

const ROWS = [1, 2, 3, 4, 5];

export const GeneralProgressWidgetSkeleton = ({
	className,
}: GeneralProgressWidgetSkeletonProps) => {
	return (
		<CardSkeleton className={classNames(styles.card, className)} title="title">
			<Flex direction="column" gap="12">
				<Skeleton width="100%" height="44px" borderRadius="12px" />
				{ROWS.map((item) => (
					<Skeleton key={item} width="100%" height="40px" />
				))}
			</Flex>
		</CardSkeleton>
	);
};
