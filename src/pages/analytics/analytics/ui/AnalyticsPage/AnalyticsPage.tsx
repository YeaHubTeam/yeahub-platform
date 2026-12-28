import { useAppSelector } from '@/shared/libs';
import { Flex } from '@/shared/ui/Flex';

import { getActiveProfile } from '@/entities/profile';

import { MostDifficultQuestionsWidget } from '@/widgets/analytics/MostDifficultQuestionsWidget';
import { PageWrapper } from '@/widgets/PageWrapper';

export const AnalyticsPage = () => {
	const activeProfile = useAppSelector(getActiveProfile);
	const specId = activeProfile?.specializationId;
	return (
		<PageWrapper
			shouldVerify
			hasData
			stubs={{}}
			content={
				<Flex gap="20">
					<Flex direction="column" gap="20">
						<MostDifficultQuestionsWidget specId={specId} />
					</Flex>
					<Flex direction="column" gap="20"></Flex>
				</Flex>
			}
		>
			{({ content }) => content}
		</PageWrapper>
	);
};
