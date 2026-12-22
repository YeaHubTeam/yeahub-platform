import * as yup from 'yup';

import { i18n, Translation } from '@/shared/config';

import { ClientType } from '@/entities/featureFlag';

import { CreateFeatureFlagFormValues } from '../model/types/flagCreateTypes';

export const featureFlagCreateSchema: yup.ObjectSchema<CreateFeatureFlagFormValues> = yup
	.object()
	.shape({
		flag: yup
			.string()
			.min(3, ({ min }) => i18n.t(Translation.VALIDATION_MIN_VALUE, { min }))
			.max(50, ({ max }) => i18n.t(Translation.VALIDATION_MAX_VALUE, { max }))
			.matches(/^\S*$/, () => i18n.t(Translation.VALIDATION_NO_SPACE))
			.matches(/^[^A-Z]*$/, () => i18n.t(Translation.VALIDATION_NO_UPPERCASE))
			.matches(/^[a-z.-]+$/, () => i18n.t(Translation.VALIDATION_LATIN_CHARACTERS_AND_SYMBOLS))
			.required(i18n.t(Translation.VALIDATION_REQUIRED)),
		description: yup
			.string()
			.max(1000, ({ max }) => i18n.t(Translation.VALIDATION_MAX_VALUE, { max }))
			.required(i18n.t(Translation.VALIDATION_REQUIRED)),
		roleIds: yup.array().of(yup.number().required()),
		clientType: yup.mixed<ClientType>().required(i18n.t(Translation.VALIDATION_REQUIRED)),
		enabled: yup.boolean().required(i18n.t(Translation.VALIDATION_REQUIRED)),
	});
