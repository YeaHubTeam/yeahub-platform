import { ReferralCreateForm } from '@/features/referral/createReferral';

import { PageWrapper } from '@/widgets/PageWrapper';

const ReferralCreatePage = () => {
	const content = <ReferralCreateForm />;

	return (
		<PageWrapper hasData roles={['admin']} stubs={{}} content={content}>
			{({ content }) => content}
		</PageWrapper>
	);
};

export default ReferralCreatePage;
