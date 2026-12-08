import { DefaultBodyType, http, HttpResponse } from 'msw';

import { companiesMock, Company } from '@/entities/company';

import { createCompanyApiUrls } from '../../model/constants/createCompanyConstants';
import {
	CreateCompanyBodyRequest,
	CreateCompanyResponse,
} from '../../model/types/companyCreateTypes';

export const createCompanyMock = http.post<
	CreateCompanyBodyRequest,
	DefaultBodyType,
	CreateCompanyResponse
>(process.env.API_URL + createCompanyApiUrls.createCompany, async ({ request }) => {
	const body = (await request.json()) as CreateCompanyBodyRequest;

	const newCompany: Company = {
		id: crypto.randomUUID(),
		title: body.title,
		legalName: body.legalName,
		description: body.description,
		imageSrc: body.imageSrc ?? '',
		inn: body.inn,
		kpp: body.kpp,
		createdAt: new Date().toISOString(),
		updatedAt: new Date().toISOString(),
		createdBy: { id: '1', username: 'admin' },
	};

	companiesMock.data.push(newCompany);
	companiesMock.total += 1;

	return HttpResponse.json(newCompany);
});
