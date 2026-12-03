import { useFormContext } from 'react-hook-form';
import { useTranslation } from 'react-i18next';

import { Translation } from '@/shared/config';
import { BackButton } from '@/shared/ui/BackButton';
import { Button } from '@/shared/ui/Button';
import { Flex } from '@/shared/ui/Flex';
import { FormCancelButton } from '@/shared/ui/FormCancelButton';

import { useCreateResourceMutation } from '@/features/resources/createResource/api/createResourceApi';

import { CreateResourceFormValues } from '../../model/types/resourceCreateTypes';

export const ResourceCreateFormHeader = () => {
	const [createResourceMutation, { isLoading }] = useCreateResourceMutation();
	const { handleSubmit } = useFormContext<CreateResourceFormValues>();
	const { t } = useTranslation(['translation']);

	const onResourceCreate = async (data: CreateResourceFormValues) => {
		await createResourceMutation(data);
	};

	return (
		<Flex align="center" gap="8" justify="between">
			<BackButton />
			<Flex gap="10" justify="between">
				<FormCancelButton disabled={isLoading} />
				<Button disabled={isLoading} onClick={handleSubmit(onResourceCreate)}>
					{t(Translation.SAVE)}
				</Button>
			</Flex>
		</Flex>
	);
};
