import { ResourceCreateForm } from '@/features/resources/createResource';

import { PageWrapper } from '@/widgets/PageWrapper';

const ResourceCreatePage = () => {
	const content = <ResourceCreateForm />;

	return (
		<PageWrapper hasData roles={['admin', 'author']} stubs={{}} content={content}>
			{({ content }) => content}
		</PageWrapper>
	);
};

export default ResourceCreatePage;
