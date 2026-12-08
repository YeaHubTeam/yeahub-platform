import { Company } from '@/entities/company';

export interface CreateCompanyFormValues {
	title: string;
	description: string;
	companyImage: string | null;
	imageSrc: string | null;
}

export interface CreateCompanyBodyRequest {
	title: string;
	legalName?: string;
	description?: string;
	companyImage?: string;
	imageSrc?: string;
	inn?: string;
	kpp?: string;
}

export type CreateCompanyResponse = Company;

export type CreateCompanyError =
	| 'auth.auth.unauthorized'
	| 'auth.user.verified'
	| 'auth.roles.admin_or_author_required'
	| 'company.user.not_found'
	| 'company.company.create_conflict'
	| 'storage.image.invalid_format'
	| 'storage.image.too_large'
	| 'tinify.tinify.compress_failed'
	| 'tinify.tinify.resize_failed';
