import { yupResolver } from '@hookform/resolvers/yup';
import { FormProvider, useForm } from 'react-hook-form';

import { Card } from '@/shared/ui/Card';
import { Flex } from '@/shared/ui/Flex';
import { LeavingPageBlocker } from '@/shared/ui/LeavingPageBlocker';

import { testQuestionCreateSchema } from '../../lib/validation/testQuestionCreateSchema';
import { CreateTestQuestionFormValues } from '../../model/types/testQuestionCreateTypes';
import { TestQuestionCreateFormHeader } from '../TestQuestionCreateFormHeader/TestQuestionCreateFormHeader';
import { TestQuestionFormFields } from '../TestQuestionFormFields/TestQuestionFormFields';

import styles from './TestQuestionCreateForm.module.css';

const defaultValues: CreateTestQuestionFormValues = {
	title: '',
	description: '',
	keywords: [],
	status: 'public',
	rate: 3,
	complexity: 5,
	variants: { a: '', b: '' },
	successVariants: [],
	specializations: [],
	skills: [],
};

export const TestQuestionCreateForm = () => {
	const methods = useForm<CreateTestQuestionFormValues>({
		defaultValues,
		resolver: yupResolver(testQuestionCreateSchema),
		mode: 'onTouched',
	});
	const { isDirty, isSubmitted, isSubmitting } = methods.formState;

	return (
		<FormProvider {...methods}>
			<LeavingPageBlocker isBlocked={isDirty && !isSubmitted && !isSubmitting}>
				<Flex componentType="main" direction="column" gap="24">
					<TestQuestionCreateFormHeader />
					<Card className={styles.content}>
						<TestQuestionFormFields />
					</Card>
				</Flex>
			</LeavingPageBlocker>
		</FormProvider>
	);
};
