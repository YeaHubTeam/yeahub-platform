import { yupResolver } from '@hookform/resolvers/yup';
import { FormProvider, useForm } from 'react-hook-form';

import { Card } from '@/shared/ui/Card';
import { Flex } from '@/shared/ui/Flex';
import { LeavingPageBlocker } from '@/shared/ui/LeavingPageBlocker';

import { Topic, TopicForm } from '@/entities/topic';

import { topicEditSchema } from '../../lib/validation/topicEditSchema';
import { EditTopicFormValues } from '../../model/types/topicEditTypes';
import { TopicEditFormHeader } from '../TopicEditFormHeader/TopicEditFormHeader';

import styles from './TopicEditForm.module.css';

interface TopicEditFormProps {
	topic: Topic;
}

export const TopicEditForm = ({ topic }: TopicEditFormProps) => {
	const topicsMethods = useForm<EditTopicFormValues>({
		resolver: yupResolver(topicEditSchema),
		mode: 'onTouched',
		defaultValues: {
			title: topic.title,
			description: topic.description,
			skillId: topic.skill?.id,
		},
	});

	const { isDirty, isSubmitted, isSubmitting } = topicsMethods.formState;

	return (
		<FormProvider {...topicsMethods}>
			<LeavingPageBlocker isBlocked={isDirty && !isSubmitted && !isSubmitting}>
				<Flex componentType="main" direction="column" gap="24">
					<TopicEditFormHeader topicId={topic.id} />
					<Card className={styles.content}>
						<TopicForm />
					</Card>
				</Flex>
			</LeavingPageBlocker>
		</FormProvider>
	);
};
