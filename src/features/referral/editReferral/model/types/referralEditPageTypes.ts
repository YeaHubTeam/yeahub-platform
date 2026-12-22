import { CreateOrEditRefLinkFormValues, RefLink } from '@/entities/referral';

export type EditRefLinkFormValues = CreateOrEditRefLinkFormValues & { isMy?: boolean };

export type EditRefLinkBodyRequest = CreateOrEditRefLinkFormValues;
export type EditRefLinkResponse = RefLink;

export type EditRefLinkError =
	| 'auth.auth.unauthorized'
	| 'auth.user.verified'
	| 'referral.user.not_owner'
	| 'referral.link.not_find'
	| 'referral.link.already_exists';
