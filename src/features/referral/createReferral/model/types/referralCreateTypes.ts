import { CreateRefLinkFormValues, RefLink } from '@/entities/referral';

export type CreateRefLinkBodyRequest = Omit<CreateRefLinkFormValues, 'isMy'>;
export type CreateRefLinkResponse = RefLink;

export type CreateReflinkError =
	'auth.auth.unauthorized' | 'auth.user.verifie' | 'referral.user.not_owner';
