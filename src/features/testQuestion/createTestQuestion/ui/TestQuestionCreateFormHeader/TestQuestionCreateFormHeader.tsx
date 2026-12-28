import { useFormContext } from 'react-hook-form';
import { useTranslation } from 'react-i18next';

import { i18Namespace, Translation } from '@/shared/config';
import { BackButton } from '@/shared/ui/BackButton';
import { Button } from '@/shared/ui/Button';
import { Flex } from '@/shared/ui/Flex';
import { FormCancelButton } from '@/shared/ui/FormCancelButton';

import { useCreateTestQuestionMutation } from '../../api/createTestQuestionApi';
import { CreateTestQuestionFormValues } from '../../model/types/testQuestionCreateTypes';

export const TestQuestionCreateFormHeader = () => {
	const { t } = useTranslation(i18Namespace.translation);
	const [createTestQuestion, { isLoading }] = useCreateTestQuestionMutation();
	const { handleSubmit } = useFormContext<CreateTestQuestionFormValues>();

	const onCreateTestQuestion = async (data: CreateTestQuestionFormValues) => {
		await createTestQuestion(data);
	};

	return (
		<Flex align="center" gap="8" justify="between">
			<BackButton />
			<Flex gap="10">
				<FormCancelButton disabled={isLoading} />
				<Button disabled={isLoading} onClick={handleSubmit(onCreateTestQuestion)}>
					{t(Translation.SAVE)}
				</Button>
			</Flex>
		</Flex>
	);
};
