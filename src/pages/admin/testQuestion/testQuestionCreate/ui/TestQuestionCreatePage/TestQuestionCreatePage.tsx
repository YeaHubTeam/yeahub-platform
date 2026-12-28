import { TestQuestionCreateForm } from '@/features/testQuestion/createTestQuestion';

import { PageWrapper } from '@/widgets/PageWrapper';

const TestQuestionCreatePage = () => {
	return (
		<PageWrapper
			hasData
			roles={['admin', 'author']}
			stubs={{}}
			content={<TestQuestionCreateForm />}
		>
			{({ content }) => content}
		</PageWrapper>
	);
};

export default TestQuestionCreatePage;
