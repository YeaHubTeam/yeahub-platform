import * as yup from 'yup';

import { i18n, Translation } from '@/shared/config';

import { EditRefLinkFormValues } from '../../model/types/referralEditPageTypes';

export const referralEditSchema: yup.ObjectSchema<EditRefLinkFormValues> = yup.object().shape({
	id: yup.string().required(),
	refCode: yup
		.string()
		.required(() => i18n.t(Translation.VALIDATION_REQUIRED))
		.min(3, () => i18n.t(Translation.VALIDATION_LENGTH_MIN, { count: 3 }))
		.max(50, () => i18n.t(Translation.VALIDATION_LENGTH_MAX, { count: 50 }))
		.matches(/^[A-Z0-9]+$/, 'Только заглавные латинские буквы и цифры'),
	url: yup.string().required(() => i18n.t(Translation.VALIDATION_REQUIRED)),
	ownerId: yup.string().required(() => i18n.t(Translation.VALIDATION_REQUIRED)),
	isMy: yup.boolean().optional(),
});
