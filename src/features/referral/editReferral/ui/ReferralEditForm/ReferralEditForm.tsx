import { yupResolver } from '@hookform/resolvers/yup';
import { FormProvider, useForm } from 'react-hook-form';

import { Card } from '@/shared/ui/Card';
import { Flex } from '@/shared/ui/Flex';
import { LeavingPageBlocker } from '@/shared/ui/LeavingPageBlocker';

import { ReferralForm, RefLink } from '@/entities/referral';

import { referralEditSchema } from '../../lib/validation/referralEditSchema';
import { EditRefLinkFormValues } from '../../model/types/referralEditPageTypes';
import { ReferralEditFormHeader } from '../ReferralEditFormHeader/ReferralEditFormHeader';

import styles from './ReferralEditForm.module.css';

interface ReferralEditFormProps {
	refLink: RefLink;
}

export const ReferralEditForm = ({ refLink }: ReferralEditFormProps) => {
	const methods = useForm<EditRefLinkFormValues>({
		resolver: yupResolver(referralEditSchema),
		mode: 'onTouched',
		defaultValues: { ...refLink },
	});

	const { isDirty, isSubmitted, isSubmitting } = methods.formState;
	return (
		<FormProvider {...methods}>
			<LeavingPageBlocker isBlocked={isDirty && !isSubmitted && !isSubmitting}>
				<Flex componentType="main" direction="column" gap="24">
					<ReferralEditFormHeader />
					<Card className={styles.content}>
						<ReferralForm isEdit={true} />
					</Card>
				</Flex>
			</LeavingPageBlocker>
		</FormProvider>
	);
};
