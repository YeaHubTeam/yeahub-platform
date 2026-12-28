import { useTranslation } from 'react-i18next';

import { Analytics, i18Namespace, Translation } from '@/shared/config';
import { Flex } from '@/shared/ui/Flex';
import { Icon } from '@/shared/ui/Icon';
import { Text } from '@/shared/ui/Text';
import { Tooltip } from '@/shared/ui/Tooltip';

import type { GetRatingsStatsResponse } from '@/entities/rating';

interface RatingStatsTooltipProps {
	stats: GetRatingsStatsResponse;
}

export const RatingStatsTooltip = ({ stats }: RatingStatsTooltipProps) => {
	const { t } = useTranslation([i18Namespace.analytics, i18Namespace.translation]);

	return (
		<Tooltip
			title={
				<Flex direction="column" gap="8">
					<Text variant="body3">
						{t(Analytics.RATING_TOOLTIP_TOTAL_PARTICIPANTS)}: {stats.allUsers}
					</Text>

					<Text variant="body3">
						{t(Translation.TOTAL_QUESTIONS, { ns: i18Namespace.translation })}: {stats.allQuestions}
					</Text>

					<Text variant="body3">
						{t(Analytics.RATING_TOOLTIP_AVERAGE_PROGRESS)}: {stats.averageProgress}%
					</Text>
				</Flex>
			}
			placement="bottom-end"
		>
			<Icon icon="info" size={20} />
		</Tooltip>
	);
};
