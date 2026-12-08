import { PageWrapper } from '@/widgets/PageWrapper';

const TestQuestionEditPage = () => {
	return (
		<PageWrapper hasData roles={['admin', 'author']} stubs={{}} content={<div />}>
			{({ content }) => content}
		</PageWrapper>
	);
};

export default TestQuestionEditPage;
