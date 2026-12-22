import { Response } from '@/shared/libs';

export interface RefLink {
	id: string;
	ownerId: string;
	ownerUsername: string;
	refCode: string;
	url: string;
	linkedCount: number;
	amountSum: number;
	createdAt: string;
	updatedAt: string;
}

export type GetRefLinksParamsRequest = {
	ownerId?: string;
	search?: string;
	sortBy?: 'linkedCount' | 'amountSum' | 'refCode' | 'createdAt';
	sortOrder?: 'ASC' | 'DESC';
	page?: number;
	limit?: number;
};

export type GetRefLinksResponse = Response<RefLink[]>;

export type CreateOrEditRefLinkFormValues = Pick<RefLink, 'id' | 'refCode' | 'url' | 'ownerId'>;

export type CreateRefLinkFormValues = Omit<CreateOrEditRefLinkFormValues, 'id'> & {
	isMy?: boolean;
};

export type GetRefLinkIdParamsRequest = {
	id: string;
};

export type GetRefLinkByIdResponse = RefLink;
