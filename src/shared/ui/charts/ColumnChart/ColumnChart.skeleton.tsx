import { Skeleton } from '@/shared/ui/Skeleton';

/**
 * Skeleton for ColumnChart component.
 * Used as a placeholder while data is loading.
 *
 * @returns JSX.Element
 */
export const ColumnChartSkeleton = () => {
	return <Skeleton width={24} height={209} borderRadius="6px 6px 0 0" />;
};
