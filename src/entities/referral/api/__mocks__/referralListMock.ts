import { DefaultBodyType, http, HttpResponse } from 'msw';

import { calculatePagination } from '@/shared/libs';

import { referralApiUrls } from '../../model/constants/referralConstants';
import type { GetRefLinksParamsRequest, GetRefLinksResponse } from '../../model/types/referral';

import { referralsMock } from './data';

export const referralListMock = http.get<
	Record<keyof GetRefLinksParamsRequest, string>,
	DefaultBodyType,
	GetRefLinksResponse
>(process.env.API_URL + referralApiUrls.getReferralLinks, ({ request }) => {
	const url = new URL(request.url);
	const page = Number(url.searchParams.get('page') ?? 1);
	const limit = Number(url.searchParams.get('limit') ?? 10);
	const search = url.searchParams.get('search');
	const ownerId = url.searchParams.get('ownerId');
	const sortBy = url.searchParams.get('sortBy');
	const sortOrder = url.searchParams.get('sortOrder');

	let data = referralsMock.filter((ref) => {
		const searchMatch = search ? ref.refCode.toLowerCase().includes(search.toLowerCase()) : true;
		const ownerMatch = ownerId ? ref.ownerId === ownerId : true;
		return searchMatch && ownerMatch;
	});

	if (sortBy) {
		data = [...data].sort((a, b) => {
			const aVal = a[sortBy as keyof typeof a];
			const bVal = b[sortBy as keyof typeof b];
			if (typeof aVal === 'number' && typeof bVal === 'number') {
				return sortOrder === 'ASC' ? aVal - bVal : bVal - aVal;
			}
			return sortOrder === 'ASC'
				? String(aVal).localeCompare(String(bVal))
				: String(bVal).localeCompare(String(aVal));
		});
	}

	const paginationData = calculatePagination(data, page, limit);

	return HttpResponse.json({
		data: paginationData,
		page,
		total: data.length,
		limit,
	});
});
