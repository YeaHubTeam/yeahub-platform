import { Translation } from '@/shared/config';

import { CreateCompanyError } from '../../model/types/companyCreateTypes';

export const getCreateCompanyApiErrorMessage = (
	error: ApiErrorData<CreateCompanyError>,
): Translation => {
	switch (error.message) {
		case 'auth.auth.unauthorized':
			return Translation.TOAST_COMPANIES_CREATE_AUTH_UNAUTHORIZED;
		case 'auth.user.verified':
			return Translation.TOAST_COMPANIES_CREATE_AUTH_USER_VERIFIED;
		case 'auth.roles.admin_or_author_required':
			return Translation.TOAST_COMPANIES_CREATE_AUTH_ROLES_ADMIN_OR_AUTHOR_REQUIRED;
		case 'company.user.not_found':
			return Translation.TOAST_COMPANIES_CREATE_USER_NOT_FOUND;
		case 'company.company.create_conflict':
			return Translation.TOAST_COMPANIES_CREATE_CONFLICT;
		case 'storage.image.invalid_format':
			return Translation.TOAST_COMPANIES_CREATE_IMAGE_INVALID_FORMAT;
		case 'storage.image.too_large':
			return Translation.TOAST_COMPANIES_CREATE_IMAGE_TOO_LARGE;
		case 'tinify.tinify.compress_failed':
			return Translation.TOAST_COMPANIES_CREATE_TINIFY_COMPRESS_FAILED;
		case 'tinify.tinify.resize_failed':
			return Translation.TOAST_COMPANIES_CREATE_TINIFY_RESIZE_FAILED;
		default:
			return Translation.TOAST_COMPANIES_CREATE_FAILED;
	}
};
