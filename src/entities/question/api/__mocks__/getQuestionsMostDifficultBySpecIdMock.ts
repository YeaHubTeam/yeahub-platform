import { DefaultBodyType, HttpResponse, http } from 'msw';

import { questionApiUrls } from '../../model/constants/question';
import { GetQuestionsMostDifficultBySpecIdResponse } from '../../model/types/question';

import { mostDifficultQuestionsMock } from './data/mostDifficultQuestionsMock';

export const getQuestionsMostDifficultBySpecIdMock = http.get<
	Record<string, string>,
	DefaultBodyType,
	GetQuestionsMostDifficultBySpecIdResponse
>(process.env.API_URL + questionApiUrls.getQuestionsMostDifficultBySpecId, () =>
	HttpResponse.json(mostDifficultQuestionsMock),
);
