import { Response } from '@/shared/libs';

export type GetRatingsStatsParamsRequest = {
	type?: 'questions' | 'tests';
	specializationId: number;
};

interface RatingSpecialization {
	id: number;
	title: string;
}

export interface GetRatingsStatsResponse {
	specialization: RatingSpecialization;
	allUsers: number;
	averageProgress: number;
	allQuestions: number;
}

export type GetRatingsParamsRequest = {
	type?: 'questions' | 'tests';
	specializationId: number;
	page?: number;
	limit?: number;
};

export type GetPositionProfileResponse = {
	userId: string;
	username: string;
	imageSrc: string;
	specialization: string;
	place: number;
	ratingPoints: number;
	progress: number;
	allUsers: number;
};

export interface Rating {
	userId: string;
	place: number;
	username: string;
	avatarUrl: string;
	ratingPoints: number;
	progress: number;
}

export type GetRatingsResponse = Response<Rating[]>;
