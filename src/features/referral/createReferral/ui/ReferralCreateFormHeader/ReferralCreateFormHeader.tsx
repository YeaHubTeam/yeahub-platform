import { useFormContext } from 'react-hook-form';
import { useTranslation } from 'react-i18next';

import { i18Namespace, Translation } from '@/shared/config';
import { BackButton } from '@/shared/ui/BackButton';
import { Button } from '@/shared/ui/Button';
import { Flex } from '@/shared/ui/Flex';
import { FormCancelButton } from '@/shared/ui/FormCancelButton';

import { useCreateReferralLinksMutation } from '../../api/createReferralApi';
import { CreateRefLinkFormValues } from '../../model/types/referralCreateTypes';

interface ReferralCreateFormHeaderProps {
	onSuccess: () => void;
}

export const ReferralCreateFormHeader = ({ onSuccess }: ReferralCreateFormHeaderProps) => {
	const [createRefLinkMutation, { isLoading }] = useCreateReferralLinksMutation();
	const { handleSubmit } = useFormContext<CreateRefLinkFormValues>();
	const { t } = useTranslation([i18Namespace.referral, i18Namespace.translation]);

	const onCreateRefLink = async (data: CreateRefLinkFormValues) => {
		try {
			await createRefLinkMutation(data).unwrap();
			onSuccess();
		} catch {
			return;
		}
	};
	return (
		<Flex align="center" gap="8" justify="between">
			<BackButton />
			<Flex gap="10" justify="between">
				<FormCancelButton disabled={isLoading} />
				<Button disabled={isLoading} onClick={handleSubmit(onCreateRefLink)}>
					{t(Translation.SAVE, { ns: 'translation' })}
				</Button>
			</Flex>
		</Flex>
	);
};
