import { LearnedSkillsChart } from '@/widgets/analytics/LearnedSkillsChart';
import { PageWrapper } from '@/widgets/PageWrapper';

export const AnalyticsPage = () => {
	return (
		<PageWrapper shouldVerify hasData stubs={{}} content={<LearnedSkillsChart />}>
			{({ content }) => content}
		</PageWrapper>
	);
};
