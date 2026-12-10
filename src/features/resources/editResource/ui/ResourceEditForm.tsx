import { yupResolver } from '@hookform/resolvers/yup';
import { FormProvider, useForm } from 'react-hook-form';

import { Card } from '@/shared/ui/Card';
import { Flex } from '@/shared/ui/Flex';
import { LeavingPageBlocker } from '@/shared/ui/LeavingPageBlocker';

import { ResourceForm } from '@/entities/resource';
import { Resource } from '@/entities/resource';

import { EditResourceSchema } from '@/features/resources/editResource/lib/validation/resourceEditSchema';
import { ResourceEditFormHeader } from '@/features/resources/editResource/ui/ResourceEditFormHeader/ResourceEditFormHeader';

import { ResourceEditFormValues } from '../model/types/resourceEditTypes';

type ResourceEditFormProps = {
	resource: Resource;
};

export const ResourceEditForm = ({ resource }: ResourceEditFormProps) => {
	const methods = useForm<ResourceEditFormValues>({
		resolver: yupResolver(EditResourceSchema),
		mode: 'onTouched',
		defaultValues: {
			id: resource.id,
			name: resource.name,
			description: resource.description,
			url: resource.url,
			keywords: resource.keywords,
			specializations: resource.specializations.map((el) => el.id),
			skills: resource.skills.map((el) => el.id),
			type: resource.type.code,
			iconBase64: null,
		},
	});

	const { isDirty, isSubmitted, isSubmitting } = methods.formState;

	return (
		<FormProvider {...methods}>
			<LeavingPageBlocker isBlocked={isDirty && !isSubmitted && !isSubmitting}>
				<Flex componentType="main" direction="column" gap="24">
					<ResourceEditFormHeader />
					<Card>
						<ResourceForm />
					</Card>
				</Flex>
			</LeavingPageBlocker>
		</FormProvider>
	);
};
