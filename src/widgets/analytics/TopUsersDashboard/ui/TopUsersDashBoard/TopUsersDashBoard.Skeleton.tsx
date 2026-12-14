import { Card } from '@/shared/ui/Card';
import { Flex } from '@/shared/ui/Flex';
import { Skeleton } from '@/shared/ui/Skeleton';

const AVATAR_SIZES = [110, 91, 82];

export const TopUsersDashboardSkeleton = () => {
	return (
		<Card>
			<Flex direction="column" gap="16">
				<Skeleton width="100%" height={24} />

				<Flex justify="between" align="center" gap="16">
					{AVATAR_SIZES.map((size) => (
						<Flex key={size} direction="column" align="center" gap="8">
							<Flex align="center" justify="center" style={{ height: 110 }}>
								<Skeleton width={size} height={size} borderRadius="50%" />
							</Flex>

							<Skeleton width={112} height={60} />
						</Flex>
					))}
				</Flex>

				<Flex justify="end">
					<Skeleton width={120} height={24} />
				</Flex>
			</Flex>
		</Card>
	);
};
