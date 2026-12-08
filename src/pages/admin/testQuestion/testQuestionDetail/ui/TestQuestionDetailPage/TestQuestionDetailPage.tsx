import { PageWrapper } from '@/widgets/PageWrapper';

const TestQuestionDetailPage = () => {
	return (
		<PageWrapper hasData roles={['admin', 'author']} stubs={{}} content={<div />}>
			{({ content }) => content}
		</PageWrapper>
	);
};

export default TestQuestionDetailPage;
