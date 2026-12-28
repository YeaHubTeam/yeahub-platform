import { useFormContext } from 'react-hook-form';
import { useTranslation } from 'react-i18next';

import { FeatureFlags, i18Namespace } from '@/shared/config';
import { Flex } from '@/shared/ui/Flex';
import { FormControl } from '@/shared/ui/FormControl';
import { FormField } from '@/shared/ui/FormField';
import { Input } from '@/shared/ui/Input';
import { Switch } from '@/shared/ui/Switch';
import { Text } from '@/shared/ui/Text';
import { TextArea } from '@/shared/ui/TextArea';

import { CreateOrEditFeatureFlagFormValues } from '../../model/types/featureFlag';
import { FeatureFlagClientSelect } from '../FeatureFlagClientSelect/FeatureFlagClientSelect';
import { FeatureFlagRoleSelect } from '../FeatureFlagRoleSelect/FeatureFlagRoleSelect';

import styles from './FeatureFlagForm.module.css';

interface FeatureFlagFormProps {
	isEdit?: boolean;
}

export const FeatureFlagForm = ({ isEdit }: FeatureFlagFormProps) => {
	const { t } = useTranslation(i18Namespace.featureFlag);

	const { control } = useFormContext<CreateOrEditFeatureFlagFormValues>();

	return (
		<>
			<Text variant="body5-strong" isMainTitle className={styles['main-title']}>
				{isEdit ? t(FeatureFlags.EDIT_PAGE_TITLE) : t(FeatureFlags.CREATE_PAGE_TITLE)}
			</Text>
			<Flex direction="column" gap="60">
				<FormField description={t(FeatureFlags.FLAG_SUBTITLE)} label={t(FeatureFlags.FLAG_TITLE)}>
					<FormControl name="flag" control={control} className={`${styles['input-form']}`}>
						{(register, hasError) => (
							<Input {...register} error={hasError} placeholder={t(FeatureFlags.FLAG_SUBTITLE)} />
						)}
					</FormControl>
				</FormField>
				<FormField
					direction="column"
					description={t(FeatureFlags.DESCRIPTION_SUBTITLE)}
					label={t(FeatureFlags.DESCRIPTION_TITLE)}
				>
					<FormControl name="description" control={control}>
						{(register, hasError) => (
							<TextArea
								state={hasError ? 'error' : 'default'}
								placeholder={t(FeatureFlags.DESCRIPTION_SUBTITLE)}
								className={styles.textarea}
								{...register}
							/>
						)}
					</FormControl>
				</FormField>
				<FormField description={t(FeatureFlags.ROLES_SUBTITLE)} label={t(FeatureFlags.ROLES_TITLE)}>
					<FormControl className={styles.select} name="roleIds" control={control}>
						{({ onChange, value }) => (
							<FeatureFlagRoleSelect onChange={onChange} value={value} hasMultiple />
						)}
					</FormControl>
				</FormField>
				<FormField
					description={t(FeatureFlags.CLIENT_SUBTITLE)}
					label={t(FeatureFlags.CLIENT_TITLE)}
				>
					<FormControl className={styles.select} name="clientType" control={control}>
						{({ onChange, value }) => (
							<FeatureFlagClientSelect onChange={onChange} value={value} hasMultiple={false} />
						)}
					</FormControl>
				</FormField>
				<FormField
					description={t(FeatureFlags.ACTIVITY_SUBTITLE)}
					label={t(FeatureFlags.ACTIVITY_TITLE)}
				>
					<FormControl className={styles.select} name="enabled" control={control}>
						{({ onChange, value }) => <Switch onChange={onChange} checked={value} />}
					</FormControl>
				</FormField>
			</Flex>
		</>
	);
};
