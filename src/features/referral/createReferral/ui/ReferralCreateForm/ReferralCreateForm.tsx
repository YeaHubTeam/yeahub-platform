import { yupResolver } from '@hookform/resolvers/yup';
import { type DefaultValues, FormProvider, useForm } from 'react-hook-form';

import { useFormPersist } from '@/shared/libs';
import { Card } from '@/shared/ui/Card';
import { Flex } from '@/shared/ui/Flex';
import { LeavingPageBlocker } from '@/shared/ui/LeavingPageBlocker';

import { ReferralForm } from '@/entities/referral';

import { referralCreateSchema } from '../../lib/validation/referralCreateSchema';
import { CreateRefLinkFormValues } from '../../model/types/referralCreateTypes';
import { ReferralCreateFormHeader } from '../ReferralCreateFormHeader/ReferralCreateFormHeader';

import styles from './ReferralCreateForm.module.css';

const defaultValues: DefaultValues<CreateRefLinkFormValues> = {
	refCode: '',
	url: '',
	ownerId: '',
	isMy: false,
};

export const ReferralCreateForm = () => {
	const refMethods = useForm<CreateRefLinkFormValues>({
		resolver: yupResolver(referralCreateSchema),
		mode: 'onTouched',
		defaultValues,
	});

	const {
		formState: { isDirty, isSubmitting, isSubmitted },
		watch,
		reset,
	} = refMethods;

	const { clearFormDraft } = useFormPersist<CreateRefLinkFormValues>({
		watch,
		reset,
		defaultValues,
	});
	return (
		<FormProvider {...refMethods}>
			<LeavingPageBlocker isBlocked={isDirty && !isSubmitted && !isSubmitting}>
				<Flex componentType="main" direction="column" gap="24">
					<ReferralCreateFormHeader onSuccess={clearFormDraft} />
					<Card className={styles.content}>
						<ReferralForm />
					</Card>
				</Flex>
			</LeavingPageBlocker>
		</FormProvider>
	);
};
