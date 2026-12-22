import { useFormContext } from 'react-hook-form';
import { useTranslation } from 'react-i18next';

import { i18Namespace, Translation } from '@/shared/config';
import { BackHeader } from '@/shared/ui/BackHeader';
import { Button } from '@/shared/ui/Button';
import { FormCancelButton } from '@/shared/ui/FormCancelButton';

import { useEditReferralLinksMutation } from '../../api/editReferralApi';
import { EditRefLinkFormValues } from '../../model/types/referralEditPageTypes';

export const ReferralEditFormHeader = () => {
	const { t } = useTranslation(i18Namespace.translation);
	const { handleSubmit } = useFormContext<EditRefLinkFormValues>();
	const [editRefLinkMutation, { isLoading }] = useEditReferralLinksMutation();
	const onEditRefLink = (data: EditRefLinkFormValues) => {
		editRefLinkMutation(data);
	};
	return (
		<BackHeader>
			<FormCancelButton disabled={isLoading} />
			<Button disabled={isLoading} onClick={handleSubmit(onEditRefLink)}>
				{t(Translation.SAVE)}
			</Button>
		</BackHeader>
	);
};
