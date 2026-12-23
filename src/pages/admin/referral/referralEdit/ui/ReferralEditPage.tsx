import { useParams } from 'react-router-dom';

import { useGetRefferalLinkByIdQuery } from '@/entities/referral';

import { ReferralEditForm } from '@/features/referral/editReferral';

import { PageWrapper, PageWrapperStubs } from '@/widgets/PageWrapper';

const ReferralEditPage = () => {
	const { refId } = useParams<{ refId: string }>();
	const {
		data: refLink,
		isLoading,
		isError,
		refetch,
	} = useGetRefferalLinkByIdQuery({ id: refId! });
	const stubs: PageWrapperStubs = {
		error: {
			onClick: refetch,
		},
	};
	const content = refLink ? <ReferralEditForm refLink={refLink} /> : null;
	return (
		<PageWrapper
			isLoading={isLoading}
			hasError={isError}
			hasData={!!refLink}
			roles={['admin']}
			stubs={stubs}
			content={content}
		>
			{({ content }) => content}
		</PageWrapper>
	);
};

export default ReferralEditPage;
