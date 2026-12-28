export interface RefFilterParams {
	page?: number;
	search?: string;
	ownerId?: string;
	isMy?: boolean;
	sortBy?: 'linkedCount' | 'amountSum' | 'refCode' | 'createdAt';
	sortOrder?: 'ASC' | 'DESC';
}
