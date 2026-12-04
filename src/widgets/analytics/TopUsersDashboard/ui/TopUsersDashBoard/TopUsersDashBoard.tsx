import { useTranslation } from 'react-i18next';

import { i18Namespace, Translation } from '@/shared/config';
import { Card } from '@/shared/ui/Card';
import { Flex } from '@/shared/ui/Flex';

import { useGetRatingsStatsQuery, useGetRatingsQuery } from '@/entities/rating';

import { TopUserCard } from '../TopUserCard/TopUserCard';

import { TopUsersDashboardSkeleton } from './TopUsersDashBoard.Skeleton';

export const TopUsersDashBoard = () => {
	const specializationId = 11;
	const { t } = useTranslation(i18Namespace.translation);

	const { data: stats, isLoading: isStatsLoading } = useGetRatingsStatsQuery({
		specializationId,
		type: 'questions',
	});

	const { data: ratings, isLoading: isRatingsLoading } = useGetRatingsQuery({
		specializationId,
		type: 'questions',
		limit: 3,
	});

	const isLoading = isStatsLoading || isRatingsLoading;

	if (isLoading) {
		return <TopUsersDashboardSkeleton />;
	}

	if (!stats || !ratings) {
		return null;
	}

	return (
		<Card
			title={`${t(Translation.TOP_USERS_TITLE)} ${stats.specialization.title}`}
			isActionPositionBottom
			actionRoute="/"
		>
			<Flex justify="center" align="center" gap="16">
				{ratings.data.map((user) => {
					const { place } = user;

					if (place !== 1 && place !== 2 && place !== 3) {
						return null;
					}

					return (
						<TopUserCard
							key={user.userId}
							avatar={user.avatarUrl}
							name={user.username}
							score={user.ratingPoints}
							maxScore={stats.allQuestions}
							rank={place}
							progress={user.progress}
						/>
					);
				})}
			</Flex>
		</Card>
	);
};
