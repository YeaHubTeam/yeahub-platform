import * as yup from 'yup';

import { i18n, Translation } from '@/shared/config';

import { CreateCompanyFormValues } from '../../model/types/companyCreateTypes';

const TITLE_MAX_LENGTH = 256;
const DESCRIPTION_MAX_LENGTH = 1000;

export const companyCreateSchema: yup.ObjectSchema<CreateCompanyFormValues> = yup.object().shape({
	title: yup
		.string()
		.trim()
		.required(i18n.t(Translation.VALIDATION_REQUIRED))
		.max(TITLE_MAX_LENGTH, i18n.t(Translation.VALIDATION_LENGTH_MAX, { count: TITLE_MAX_LENGTH })),
	description: yup
		.string()
		.max(
			DESCRIPTION_MAX_LENGTH,
			i18n.t(Translation.VALIDATION_LENGTH_MAX, { count: DESCRIPTION_MAX_LENGTH }),
		)
		.default(''),
	companyImage: yup.string().nullable().defined().default(null),
	imageSrc: yup.string().nullable().defined().default(null),
});
