import { ColumnChartSkeleton } from '@/shared/ui/charts';
import { Flex } from '@/shared/ui/Flex';
import { TextSkeleton } from '@/shared/ui/Text';

export const SkillStatItemSkeleton = () => {
	return (
		<Flex direction="column" align="center" gap="4">
			<TextSkeleton variant="body2" width={40} />
			<ColumnChartSkeleton />
			<TextSkeleton variant="body2" width={40} />
		</Flex>
	);
};
