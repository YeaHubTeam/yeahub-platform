import { Flex } from '@/shared/ui/Flex';

import { GeneralProgressWidget } from '@/widgets/analytics/GeneralProgressWidget';
import { PageWrapper } from '@/widgets/PageWrapper';

export const AnalyticsPage = () => {
	return (
		<PageWrapper
			shouldVerify
			hasData
			stubs={{}}
			content={
				<>
					<Flex gap="20" wrap="wrap">
						<GeneralProgressWidget />
					</Flex>
				</>
			}
		>
			{({ content }) => content}
		</PageWrapper>
	);
};
