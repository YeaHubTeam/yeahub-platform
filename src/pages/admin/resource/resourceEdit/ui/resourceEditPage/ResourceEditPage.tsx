import { useTranslation } from 'react-i18next';
import { useParams } from 'react-router-dom';

import { Resources, ROUTES } from '@/shared/config';

import { useGetResourceByIdQuery } from '@/entities/resource';

import { ResourceEditForm } from '@/features/resources/editResource';

import { EditAccessGuard } from '@/widgets/EditAccessGuard';
import { PageWrapper, PageWrapperStubs } from '@/widgets/PageWrapper';

const ResourceEditPage = () => {
	const { t } = useTranslation();
	const { resourceId } = useParams<{ resourceId: string }>();
	const { data: resource, isLoading, isError, refetch } = useGetResourceByIdQuery({ resourceId });

	const content = resource ? (
		<EditAccessGuard
			authorId={resource.createdBy?.id}
			redirectTo={ROUTES.admin.resources.page}
			titleStub={t(Resources.STUB_EDIT_ACCESS_TITLE)}
			subtitleStub={t(Resources.STUB_EDIT_ACCESS_SUBTITLE)}
			buttonTextStub={t(Resources.STUB_EDIT_ACCESS_SUBMIT)}
		>
			<ResourceEditForm resource={resource} />
		</EditAccessGuard>
	) : null;

	const stubs: PageWrapperStubs = {
		error: { onClick: refetch },
	};

	if (!resource) {
		return null;
	}

	return (
		<PageWrapper
			roles={['admin', 'author']}
			isLoading={isLoading}
			hasError={isError}
			stubs={stubs}
			content={content}
			hasData={!!resource && Object.keys(resource).length > 0}
		>
			{({ content }) => content}
		</PageWrapper>
	);
};

export default ResourceEditPage;
