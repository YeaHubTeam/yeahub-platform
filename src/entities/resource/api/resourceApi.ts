import { ApiTags, baseApi, i18n, i18Namespace, Translation } from '@/shared/config';
import { handleApiError, route } from '@/shared/libs';
import { toast } from '@/shared/ui/Toast';

import { getDeleteResourceApiErrorMessage } from '@/entities/resource/lib/utils/getDeleteResourceApiErrorMessage';

import { resourceApiUrls } from '../model/constants/resource';
import {
	GetResourceTypesResponse,
	GetResourcesListParamsRequest,
	GetResourcesListResponse,
	GetResourceByIdResponse,
	GetResourceByIdParamsRequest,
	GetMyRequestsResourcesParamsRequest,
	GetMyRequestsResourcesResponse,
	GetResourceKeywordsResponse,
	GetResourceKeywordsParamsRequest,
} from '../model/types/resource';
import {
	GetResourceRequestsResponse,
	GetResourceRequestsParams,
	ResourceRequest,
} from '../model/types/resourceRequest';

const resourceApi = baseApi.injectEndpoints({
	endpoints: (build) => ({
		getResourcesList: build.query<GetResourcesListResponse, GetResourcesListParamsRequest>({
			query: (params) => ({
				url: resourceApiUrls.getResourcesList,
				params: { page: 1, limit: 10, ...params },
			}),
			providesTags: [ApiTags.RESOURCES],
		}),
		getResourceTypes: build.query<GetResourceTypesResponse, void>({
			query: () => ({
				url: resourceApiUrls.getResourceTypes,
			}),
			providesTags: [ApiTags.RESOURCES_TYPES],
		}),
		getResourceById: build.query<GetResourceByIdResponse, GetResourceByIdParamsRequest>({
			query: ({ resourceId }) => ({
				url: route(resourceApiUrls.getResourceById, resourceId || ''),
			}),
			providesTags: [ApiTags.RESOURCES],
		}),
		getMyRequestsResources: build.query<
			GetMyRequestsResourcesResponse,
			GetMyRequestsResourcesParamsRequest
		>({
			query: (params) => ({
				url: resourceApiUrls.getMyRequestsResources,
				params: {
					page: 1,
					limit: 10,
					...params,
				},
			}),
			providesTags: [ApiTags.RESOURCES_MY_REQUESTS],
		}),
		getMyRequestsResourcesReviewCount: build.query<
			number,
			GetMyRequestsResourcesParamsRequest | void
		>({
			query: (params = {}) => ({
				url: resourceApiUrls.getMyRequestsResources,
				params: { page: 1, limit: 1, status: 'pending', ...params },
			}),
			transformResponse: (response: GetMyRequestsResourcesResponse) => response.total ?? 0,
			providesTags: [ApiTags.RESOURCES_MY_REQUESTS],
		}),
		getResourceRequests: build.query<GetResourceRequestsResponse, GetResourceRequestsParams>({
			query: (params) => ({
				url: resourceApiUrls.getResourceRequests,
				params: { page: 1, limit: 10, ...params },
			}),
			providesTags: [ApiTags.RESOURCE_REQUESTS],
		}),
		getResourceRequestById: build.query<ResourceRequest, string>({
			query: (requestId) => ({
				url: route(resourceApiUrls.getResourceRequestById, requestId),
			}),
			providesTags: [ApiTags.RESOURCE_REQUEST],
		}),
		getResourceFilterKeywords: build.query<
			GetResourceKeywordsResponse,
			GetResourceKeywordsParamsRequest
		>({
			query: (params) => ({
				url: resourceApiUrls.getResourceFilterKeywords,
				params: {
					page: 1,
					limit: 100,
					...params,
				},
			}),
			providesTags: [ApiTags.RESOURCES],
		}),
		deleteResource: build.mutation<void, string>({
			query: (resourceId) => ({
				url: route(resourceApiUrls.deleteResource, resourceId),
				method: 'DELETE',
			}),
			async onQueryStarted(_, { queryFulfilled }) {
				try {
					await queryFulfilled;
					toast.success(
						i18n.t(Translation.TOAST_RESOURCES_DELETE_SINGLE_SUCCESS, {
							ns: i18Namespace.translation,
						}),
					);
				} catch (error) {
					toast.error(handleApiError(error, getDeleteResourceApiErrorMessage));
				}
			},
			invalidatesTags: [ApiTags.RESOURCES],
		}),
	}),
});

export const {
	useGetResourcesListQuery,
	useGetResourceTypesQuery,
	useGetResourceByIdQuery,
	useGetMyRequestsResourcesQuery,
	useGetResourceRequestsQuery,
	useGetMyRequestsResourcesReviewCountQuery,
	useGetResourceRequestByIdQuery,
	useGetResourceFilterKeywordsQuery,
	useDeleteResourceMutation,
} = resourceApi;
export type { GetResourcesListParamsRequest, GetResourcesListResponse };
