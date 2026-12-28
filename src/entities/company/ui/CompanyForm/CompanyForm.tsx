import { useState } from 'react';
import { useFormContext, useWatch } from 'react-hook-form';
import { useTranslation } from 'react-i18next';

import { Companies, i18Namespace } from '@/shared/config';
import { Flex } from '@/shared/ui/Flex';
import { FormControl } from '@/shared/ui/FormControl';
import { FormField } from '@/shared/ui/FormField';
import { ImageLoaderWithoutCropper } from '@/shared/ui/ImageLoaderWithoutCropper';
import { Input } from '@/shared/ui/Input';
import { Text } from '@/shared/ui/Text';
import { TextArea } from '@/shared/ui/TextArea';

import styles from './CompanyForm.module.css';

const MAX_IMAGE_SIZE_MB = 0.75;
const DESCRIPTION_LIMIT = 1000;
const BASE64_PREFIX_REGEXP = /^data:image\/[a-z0-9.+-]+;base64,/i;

interface CompanyFormProps {
	imageSrc?: string | null;
	isEdit?: boolean;
}

export const CompanyForm = ({ isEdit, imageSrc }: CompanyFormProps) => {
	const { t } = useTranslation(i18Namespace.companies);

	const { control, setValue } = useFormContext();

	const companyImage = useWatch({ control, name: 'companyImage' });
	const formImageSrc = useWatch({ control, name: 'imageSrc' });

	const [previewImg, setPreviewImg] = useState<string | null>(imageSrc || null);

	const currentPreview = companyImage ? previewImg : formImageSrc;

	const changeImage = (imageBase64: string) => {
		const image = imageBase64.replace(BASE64_PREFIX_REGEXP, '');

		setPreviewImg(imageBase64);
		setValue('companyImage', image, { shouldDirty: true });
		setValue('imageSrc', null, { shouldDirty: true });
	};

	const removeImage = () => {
		setPreviewImg(null);
		setValue('companyImage', null, { shouldDirty: true });
		setValue('imageSrc', null, { shouldDirty: true });
	};

	return (
		<>
			<Text variant="body6" className={styles['main-title']}>
				{isEdit ? t(Companies.EDIT_PAGE_TITLE) : t(Companies.CREATE_PAGE_TITLE)}
			</Text>
			<Flex direction="column" gap="60" className={styles['form-container']}>
				<FormField label={t(Companies.TITLE_FULL)} description={t(Companies.TITLE_LABEL)}>
					<FormControl name="title" control={control} className={styles['input-form']}>
						{(register, hasError) => (
							<Input
								{...register}
								placeholder={t(Companies.TITLE_PLACEHOLDER)}
								aria-label={t(Companies.TITLE_SHORT)}
								error={hasError}
								maxLength={256}
							/>
						)}
					</FormControl>
				</FormField>

				<FormField label={t(Companies.ICON_TITLE)} description={t(Companies.ICON_LABEL)}>
					<ImageLoaderWithoutCropper
						removeImage={removeImage}
						changeImage={changeImage}
						initialSrc={currentPreview}
						maxMBSize={MAX_IMAGE_SIZE_MB}
					/>
				</FormField>

				<FormField
					label={t(Companies.DESCRIPTION_FULL)}
					description={t(Companies.DESCRIPTION_LABEL)}
					direction="column"
				>
					<FormControl name="description" control={control} className={styles['textarea-form']}>
						{(field, hasError) => (
							<TextArea
								{...field}
								id="description"
								className={styles.textarea}
								placeholder={t(Companies.DESCRIPTION_PLACEHOLDER)}
								aria-label={t(Companies.DESCRIPTION_SHORT)}
								state={hasError ? 'error' : 'default'}
								limit={DESCRIPTION_LIMIT}
							/>
						)}
					</FormControl>
				</FormField>
			</Flex>
		</>
	);
};
