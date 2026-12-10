import { http, HttpResponse } from 'msw';

import { questionsMock } from '@/entities/question';

import { editQuestionApiUrls } from '../../model/constants/editQuestionConstants';
import {
	EditQuestionBodyRequest,
	EditQuestionResponse,
} from '../../model/types/questionEditPageTypes';

export const editQuestionMock = http.patch<
	{ questionId: string },
	EditQuestionBodyRequest,
	EditQuestionResponse
>(`${process.env.API_URL}${editQuestionApiUrls.editQuestion}`, async ({ params, request }) => {
	const body = await request.json();
	const { questionId } = params;
	const questions = questionsMock.data;

	const index = questions.findIndex((q) => String(q.id) === questionId);

	if (index !== -1) {
		const updatedQuestion: EditQuestionResponse = {
			...questionsMock.data[index],
			title: body.title,
			description: body.description,
			code: body.code,
			imageSrc: body.imageSrc,
			complexity: body.complexity,
			status: body.status,
			rate: body.rate,
			keywords: body.keywords,
			shortAnswer: body.shortAnswer,
			longAnswer: body.longAnswer,
			updatedAt: new Date().toISOString(),
		};
		questions[index] = updatedQuestion;
	}
	return HttpResponse.json<EditQuestionResponse>(questions[index]);
});
