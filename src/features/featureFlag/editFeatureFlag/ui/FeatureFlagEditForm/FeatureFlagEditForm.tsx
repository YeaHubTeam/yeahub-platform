import { yupResolver } from '@hookform/resolvers/yup';
import { useMemo } from 'react';
import { FormProvider, useForm } from 'react-hook-form';

import { Card } from '@/shared/ui/Card';
import { Flex } from '@/shared/ui/Flex';
import { LeavingPageBlocker } from '@/shared/ui/LeavingPageBlocker';

import { FeatureFlagForm } from '@/entities/featureFlag';
import type { FeatureFlagApiItem } from '@/entities/featureFlag';
import type { UserRole } from '@/entities/user';

import { featureFlagEditSchema } from '../../lib/validation/featureFlagEditSchema';
import { EditFeatureFlagFormValues } from '../../model/types/featureFlagEditTypes';
import { FeatureFlagEditFormHeader } from '../FeatureFlagEditFormHeader/FeatureFlagEditFormHeader';

import styles from './FeatureFlagEditForm.module.css';

interface FeatureFlagEditFormProps {
	featureFlag: FeatureFlagApiItem;
	roles: UserRole[];
}

export const FeatureFlagEditForm = ({ featureFlag, roles }: FeatureFlagEditFormProps) => {
	const defaultValues = useMemo<EditFeatureFlagFormValues>(
		() => ({
			flag: featureFlag.flag,
			description: featureFlag.description,
			clientType: featureFlag.clientType,
			enabled: featureFlag.enabled,
			roleIds: roles.filter((role) => featureFlag.roles.includes(role.name)).map((role) => role.id),
		}),
		[featureFlag, roles],
	);

	const methods = useForm<EditFeatureFlagFormValues>({
		resolver: yupResolver(featureFlagEditSchema),
		mode: 'onTouched',
		defaultValues,
	});

	const { isDirty, isSubmitted, isSubmitting } = methods.formState;

	return (
		<FormProvider {...methods}>
			<LeavingPageBlocker isBlocked={isDirty && !isSubmitted && !isSubmitting}>
				<Flex componentType="main" direction="column" gap="24">
					<FeatureFlagEditFormHeader featureFlagId={featureFlag.id} />
					<Card className={styles.content}>
						<FeatureFlagForm isEdit />
					</Card>
				</Flex>
			</LeavingPageBlocker>
		</FormProvider>
	);
};
