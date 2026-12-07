import { useParams } from 'react-router-dom';

import { useGetFeatureFlagByIdQuery } from '@/entities/featureFlag';
import { useGetUserRolesListQuery } from '@/entities/user';

import { FeatureFlagEditForm } from '@/features/featureFlag/editFeatureFlag';

import { PageWrapper, PageWrapperStubs } from '@/widgets/PageWrapper';

const FeatureFlagEditPage = () => {
	const { featureFlagId } = useParams<{ featureFlagId: string }>();

	const {
		data: featureFlag,
		isLoading: isFlagLoading,
		isError: isFlagError,
		refetch: refetchFlag,
	} = useGetFeatureFlagByIdQuery({ featureFlagId: featureFlagId! });

	const {
		data: roles,
		isLoading: isRolesLoading,
		isError: isRolesError,
		refetch: refetchRoles,
	} = useGetUserRolesListQuery();

	const stubs: PageWrapperStubs = {
		error: {
			onClick: () => {
				if (isFlagError) refetchFlag();
				if (isRolesError) refetchRoles();
			},
		},
	};

	const content =
		featureFlag && roles ? <FeatureFlagEditForm featureFlag={featureFlag} roles={roles} /> : null;

	return (
		<PageWrapper
			isLoading={isFlagLoading || isRolesLoading}
			hasError={isFlagError || isRolesError}
			hasData={!!featureFlag && !!roles}
			roles={['admin']}
			stubs={stubs}
			content={content}
		>
			{({ content }) => content}
		</PageWrapper>
	);
};

export default FeatureFlagEditPage;
