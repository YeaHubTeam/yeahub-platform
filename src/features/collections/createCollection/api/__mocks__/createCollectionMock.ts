import { http, HttpResponse } from 'msw';

import { getMockAuthAuthor, getMockAuthProfile } from '@/entities/auth';
import { Collection, collectionsMock } from '@/entities/collection';
import { companiesMock } from '@/entities/company';
import { questionsMock } from '@/entities/question';
import { specializationsMock } from '@/entities/specialization';
import { tasksMock } from '@/entities/task';

import { createCollectionApiUrls } from '../../model/constants/createCollectionConstants';
import {
	CreateCollectionBodyRequest,
	CreateCollectionResponse,
	CreateCollectionsError,
} from '../../model/types/collectionCreateTypes';
export const createCollectionMock = http.post<
	Record<string, never>,
	CreateCollectionBodyRequest,
	CreateCollectionResponse | ApiErrorData<CreateCollectionsError>
>(process.env.API_URL + createCollectionApiUrls.createCollection, async ({ request }) => {
	const profile = getMockAuthProfile(request);
	if (!profile) {
		return HttpResponse.json(
			{ message: 'auth.auth.unauthorized', statusCode: 401, description: 'Authentication failed' },
			{ status: 401 },
		);
	}
	if (!profile.isVerified) {
		return HttpResponse.json(
			{
				message: 'auth.user.verified',
				statusCode: 403,
				description: 'Route is available for verified users!',
			},
			{ status: 403 },
		);
	}
	const roles = profile.userRoles?.map((role) => role.name) || [];
	if (!roles.includes('admin') && !roles.includes('author')) {
		return HttpResponse.json(
			{
				message: 'auth.roles.admin_or_author_required',
				statusCode: 403,
				description: 'Admin or author role required',
			},
			{ status: 403 },
		);
	}
	const body = await request.json();
	const questions = questionsMock.data.filter(({ id }) => body.questions?.includes(id));
	const tasks = tasksMock.filter(({ id }) => body.taskIds?.includes(id));
	const newCollection: Collection = {
		id: Date.now(),
		title: body.title,
		description: body.description,
		imageSrc: body.imageSrc ?? null,
		createdAt: new Date().toISOString(),
		updatedAt: new Date().toISOString(),
		keywords: body.keywords,
		isFree: body.isFree,
		tariff: body.isFree ? 'free' : 'premium',
		questions,
		questionsCount: questions.length,
		tasks,
		tasksCount: tasks.length,
		specializations: specializationsMock.filter(({ id }) => body.specializations?.includes(id)),
		company: companiesMock.data.find(({ id }) => id === body.companyId) ?? null,
		companyId: body.companyId,
		createdById: profile.id,
		createdBy: getMockAuthAuthor(request) ?? null,
	};
	collectionsMock.data.push(newCollection);
	collectionsMock.total += 1;
	return HttpResponse.json(newCollection, { status: 201 });
});
