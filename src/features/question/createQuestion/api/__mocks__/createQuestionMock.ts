import { http, HttpResponse } from 'msw';

import { author } from '@/shared/libs';

import { CreateOrEditQuestionFormValues, Question, questionsMock } from '@/entities/question';
import { skillsMock } from '@/entities/skill';
import { specializationsMock } from '@/entities/specialization';
import { topicsMocks } from '@/entities/topic';

import { createQuestionApiUrls } from '@/features/question/createQuestion/model/constants/createQuestionConstants';
import { CreateQuestionResponse } from '@/features/question/createQuestion/model/types/questionCreateTypes';

export const createQuestionMock = http.post<
	Record<string, never>,
	CreateOrEditQuestionFormValues,
	CreateQuestionResponse
>(`${process.env.API_URL}${createQuestionApiUrls.createQuestion}`, async ({ request }) => {
	const body = await request.json();

	const {
		title,
		description,
		code,
		imageSrc,
		keywords,
		longAnswer,
		shortAnswer,
		status,
		rate,
		complexity,
		specializations,
		skills,
		topics,
	} = body;

	const questionSpecializations = specializationsMock.filter(({ id }) =>
		specializations.includes(id),
	);

	const questionSkills = skillsMock.filter(({ id }) => skills.includes(id));

	const questionTopics = topicsMocks.data.filter(({ id }) => topics?.includes(id));

	const now = new Date().toISOString();

	const newQuestion: Question = {
		id: Math.max(0, ...questionsMock.data.map(({ id }) => id)) + 1,
		title,
		description,
		code,
		imageSrc,
		keywords,
		longAnswer,
		shortAnswer,
		status,
		rate,
		complexity,
		createdAt: now,
		updatedAt: now,
		createdBy: author,
		updatedBy: null,
		questionSpecializations,
		questionSkills,
		questionTopics,
		checksCount: 0,
		isFavorite: false,
		isLearned: false,
	};

	questionsMock.data.push(newQuestion);

	return HttpResponse.json(newQuestion, { status: 201 });
});
