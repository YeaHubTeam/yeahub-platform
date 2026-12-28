import { Flex } from '@/shared/ui/Flex';

import { TopUsersDashBoard } from '@/widgets/analytics/TopUsersDashboard/index.ts';
import { PageWrapper } from '@/widgets/PageWrapper';

export const AnalyticsPage = () => {
	return (
		<PageWrapper
			shouldVerify
			hasData
			stubs={{}}
			content={
				<Flex>
					<TopUsersDashBoard />
				</Flex>
			}
		>
			{({ content }) => content}
		</PageWrapper>
	);
};
