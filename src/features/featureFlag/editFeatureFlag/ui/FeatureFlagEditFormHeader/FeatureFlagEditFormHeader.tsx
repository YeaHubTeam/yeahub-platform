import { useFormContext } from 'react-hook-form';
import { useTranslation } from 'react-i18next';

import { i18Namespace, Translation } from '@/shared/config';
import { BackButton } from '@/shared/ui/BackButton';
import { Button } from '@/shared/ui/Button';
import { Flex } from '@/shared/ui/Flex';
import { FormCancelButton } from '@/shared/ui/FormCancelButton';

import { useEditFeatureFlagMutation } from '../../api/editFeatureFlagApi';
import { EditFeatureFlagFormValues } from '../../model/types/featureFlagEditTypes';

interface FeatureFlagEditFormHeaderProps {
	featureFlagId: string;
}

export const FeatureFlagEditFormHeader = ({ featureFlagId }: FeatureFlagEditFormHeaderProps) => {
	const [editFeatureFlag, { isLoading }] = useEditFeatureFlagMutation();
	const { handleSubmit } = useFormContext<EditFeatureFlagFormValues>();
	const { t } = useTranslation(i18Namespace.translation);

	const onSubmit = (body: EditFeatureFlagFormValues) => {
		editFeatureFlag({ id: featureFlagId, body });
	};

	return (
		<Flex align="center" gap="8" justify="between">
			<BackButton />
			<Flex gap="10" justify="between">
				<FormCancelButton disabled={isLoading} />
				<Button disabled={isLoading} onClick={handleSubmit(onSubmit)}>
					{t(Translation.SAVE)}
				</Button>
			</Flex>
		</Flex>
	);
};
