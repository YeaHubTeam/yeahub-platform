import { Flex } from '@/shared/ui/Flex';

import { SkillStatList } from '@/widgets/analytics';
import { PageWrapper } from '@/widgets/PageWrapper';

import styles from './AnalyticsPage.module.css';

export const AnalyticsPage = () => {
	return (
		<PageWrapper
			shouldVerify
			hasData
			stubs={{}}
			content={
				<Flex wrap="wrap" gap="20" className={styles.container}>
					<SkillStatList className={styles['skill-stat']} />
				</Flex>
			}
		>
			{({ content }) => content}
		</PageWrapper>
	);
};
