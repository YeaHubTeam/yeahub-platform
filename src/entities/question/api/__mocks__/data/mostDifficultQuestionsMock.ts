import { GetQuestionsMostDifficultBySpecIdResponse } from '../../../model/types/question';

export const mostDifficultQuestionsMock: GetQuestionsMostDifficultBySpecIdResponse = {
	data: {
		id: 1,
		specialization: {
			id: 11,
			title: 'Frontend',
			slug: 'frontend',
			description: 'Frontend-разработчик',
			imageSrc: null,
			createdAt: '2024-10-03T09:08:10.605Z',
			updatedAt: null,
			createdBy: null,
		},
		calculatedAt: '2024-12-12T19:16:34.726Z',
		topStat: [
			{
				questionId: 113,
				title: 'Зачем для тега <script> добавляют атрибуты async и defer?',
				answersCount: 45,
				stat: 82,
			},
			{ questionId: 119, title: 'Как работает Shadow DOM?', answersCount: 60, stat: 52 },
			{
				questionId: 123,
				title: 'Как работают форматы ввода и валидация данных в HTML5?',
				answersCount: 85,
				stat: 76,
			},
			{
				questionId: 82,
				title: 'Объясните концепцию "поднятия" (hoisting) в JavaScript.',
				answersCount: 30,
				stat: 64,
			},
			{ questionId: 83, title: 'Как узнать какого типа переменная?', answersCount: 90, stat: 91 },
			{ questionId: 84, title: 'Для чего нужны функции?', answersCount: 55, stat: 70 },
		],
	},
	total: 6,
	page: 1,
	limit: 6,
};
