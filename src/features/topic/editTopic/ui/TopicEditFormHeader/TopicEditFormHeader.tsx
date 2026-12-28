import { useFormContext } from 'react-hook-form';
import { useTranslation } from 'react-i18next';

import { i18Namespace, Translation } from '@/shared/config';
import { BackButton } from '@/shared/ui/BackButton';
import { Button } from '@/shared/ui/Button';
import { Flex } from '@/shared/ui/Flex';
import { FormCancelButton } from '@/shared/ui/FormCancelButton';

import { useEditTopicMutation } from '../../api/editTopicApi';
import { EditTopicFormValues } from '../../model/types/topicEditTypes';

interface TopicEditFormHeaderProps {
	topicId: number;
}

export const TopicEditFormHeader = ({ topicId }: TopicEditFormHeaderProps) => {
	const { t } = useTranslation(i18Namespace.translation);
	const { handleSubmit } = useFormContext<EditTopicFormValues>();
	const [editTopicMutation, { isLoading }] = useEditTopicMutation();

	const onEditTopic = async (data: EditTopicFormValues) => {
		await editTopicMutation({ topicId, body: data });
	};

	return (
		<Flex align="center" gap="8" justify="between">
			<BackButton />
			<Flex gap="12">
				<FormCancelButton disabled={isLoading} />
				<Button size="large" disabled={isLoading} onClick={handleSubmit(onEditTopic)}>
					{t(Translation.SAVE)}
				</Button>
			</Flex>
		</Flex>
	);
};
