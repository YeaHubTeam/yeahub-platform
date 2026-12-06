import { yupResolver } from '@hookform/resolvers/yup';
import { FormProvider, useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';

import { i18Namespace, Resources } from '@/shared/config';
import { Card } from '@/shared/ui/Card';
import { Flex } from '@/shared/ui/Flex';
import { LeavingPageBlocker } from '@/shared/ui/LeavingPageBlocker';
import { Text } from '@/shared/ui/Text';

import { ResourceForm } from '@/entities/resource';

import { ResourceCreateFormHeader } from '@/features/resources/createResource/ui/ResourceCreateFormHeader/ResourceCreateFormHeader';

import { CreateResourceSchema } from '../../lib/validation/CreateResourceSchema';
import { CreateResourceFormValues } from '../../model/types/resourceCreateTypes';

import styles from './ResourceCreateForm.module.css';

const defaultValues = {
	name: '',
	description: '',
	iconBase64: null,
	specializations: [],
	skills: [],
	keywords: [],
	url: '',
};

export const ResourceCreateForm = () => {
	const { t } = useTranslation(i18Namespace.resources);
	const resourceMethods = useForm<CreateResourceFormValues>({
		resolver: yupResolver(CreateResourceSchema),
		mode: 'onTouched',
		defaultValues,
	});

	const { isDirty, isSubmitting, isSubmitted } = resourceMethods.formState;
	return (
		<>
			<FormProvider {...resourceMethods}>
				<LeavingPageBlocker isBlocked={isDirty && !isSubmitted && !isSubmitting}>
					<Flex componentType="main" direction="column" gap="24">
						<ResourceCreateFormHeader />
						<Card classNameContent={styles.content}>
							<Text variant="body6">{t(Resources.CREATE_PAGE_TITLE)}</Text>
							<ResourceForm />
						</Card>
					</Flex>
				</LeavingPageBlocker>
			</FormProvider>
		</>
	);
};
