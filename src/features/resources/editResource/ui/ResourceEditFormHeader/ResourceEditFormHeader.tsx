import { useFormContext } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';

import { i18Namespace, Translation } from '@/shared/config';
import { BackHeader } from '@/shared/ui/BackHeader';
import { Button } from '@/shared/ui/Button';

import { ResourceEditFormValues } from '@/features/resources/editResource/model/types/resourceEditTypes';

import { useEditResourceMutation } from '../../api/editResourceApi';

export const ResourceEditFormHeader = () => {
	const { t } = useTranslation(i18Namespace.translation);
	const { handleSubmit, reset } = useFormContext<ResourceEditFormValues>();
	const [editResourceMutation, { isLoading }] = useEditResourceMutation();
	const navigate = useNavigate();

	const onResetFormValues = () => {
		reset();
		navigate(-1);
	};

	const onEditResource = async (data: ResourceEditFormValues) => {
		await editResourceMutation(data);
	};
	return (
		<BackHeader>
			<Button disabled={isLoading} variant="secondary" onClick={onResetFormValues}>
				{t(Translation.CANCEL)}
			</Button>
			<Button disabled={isLoading} onClick={handleSubmit(onEditResource)}>
				{t(Translation.SAVE)}
			</Button>
		</BackHeader>
	);
};
