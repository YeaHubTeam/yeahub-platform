import { useEffect } from 'react';
import { useFormContext } from 'react-hook-form';
import { useTranslation } from 'react-i18next';

import { i18Namespace, Referral } from '@/shared/config';
import { useAppSelector } from '@/shared/libs';
import { Checkbox } from '@/shared/ui/Checkbox';
import { Flex } from '@/shared/ui/Flex';
import { FormControl } from '@/shared/ui/FormControl';
import { FormField } from '@/shared/ui/FormField';
import { Input } from '@/shared/ui/Input';
import { Text } from '@/shared/ui/Text';

import { getUserId } from '@/entities/profile/@x/referral';
import { UserSelect } from '@/entities/user/@x/referral';

import { CreateRefLinkFormValues } from '../../model/types/referral';
import { getReferralUrl } from '../../model/utils/getReferralUrl';

interface ReferralFormProps {
	isEdit?: boolean;
}

export const ReferralForm = ({ isEdit }: ReferralFormProps) => {
	const { t } = useTranslation(i18Namespace.referral);
	const { control, setValue, watch } = useFormContext<CreateRefLinkFormValues>();
	const refCode = watch('refCode');
	const isMy = watch('isMy');
	const userId = useAppSelector(getUserId);

	useEffect(() => {
		setValue('url', refCode ? getReferralUrl(refCode) : '');
	}, [refCode, setValue]);

	useEffect(() => {
		if (isMy && userId) {
			setValue('ownerId', userId);
		} else if (!isMy) {
			setValue('ownerId', '');
		}
	}, [isMy, userId, setValue]);

	return (
		<Flex direction="column" gap="28">
			<Text variant="body6">
				{isEdit ? t(Referral.EDIT_PAGE_TITLE) : t(Referral.CREATE_PAGE_TITLE)}
			</Text>
			<Flex direction="column" gap="60">
				<FormField label={t(Referral.PROMO_TITLE)} description={t(Referral.PROMO_DESCRIPTION)}>
					<FormControl name="refCode" control={control}>
						{(register, hasError) => (
							<Input {...register} error={hasError} placeholder={t(Referral.PROMO_PLACEHOLDER)} />
						)}
					</FormControl>
				</FormField>
				<FormField label={t(Referral.LINK_TITLE)} description={t(Referral.LINK_DESCRIPTION)}>
					<FormControl name="url" control={control}>
						{(register, hasError) => (
							<Input
								{...register}
								readOnly
								error={hasError}
								placeholder={t(Referral.LINK_PLACEHOLDER)}
							/>
						)}
					</FormControl>
				</FormField>
				<FormField label={t(Referral.OWNER_TITLE)} description={t(Referral.OWNER_DESCRIPTION)}>
					<Flex gap="24" align="center">
						<FormControl name="ownerId" control={control}>
							{({ onChange, value }) => (
								<UserSelect
									onChange={onChange}
									value={value}
									disabled={!!isMy}
									placeholder={t(Referral.OWNER_PLACEHOLDER)}
									showLabel={false}
								/>
							)}
						</FormControl>
						<FormControl name="isMy" control={control}>
							{({ onChange, value }) => (
								<Flex gap="10" align="center">
									<Checkbox checked={!!value} onChange={(e) => onChange(e.target.checked)} />
									<Text variant="body1">{t(Referral.IS_MY)}</Text>
								</Flex>
							)}
						</FormControl>
					</Flex>
				</FormField>
			</Flex>
		</Flex>
	);
};
