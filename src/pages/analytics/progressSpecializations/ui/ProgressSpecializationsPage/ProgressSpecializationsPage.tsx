import { useTranslation } from 'react-i18next';

import { i18Namespace, Specializations } from '@/shared/config';

import { useGetGeneralProgressQuery } from '@/entities/question';

import { AnalyticPageTemplate, useAnalyticFilters } from '@/widgets/analytics/AnalyticPageTemplate';
import { PageWrapper, PageWrapperStubs } from '@/widgets/PageWrapper';

import { ProgressSpecializationsTable } from '../ProgressSpecializationsTable/ProgressSpecializationsTable';

const ProgressSpecializationsPage = () => {
	const { t } = useTranslation(i18Namespace.specialization);
	const { filters, onChangeSpecialization, onChangePage, onResetFilters, hasFilters } =
		useAnalyticFilters({
			page: 1,
		});
	const { data, isLoading, isError, refetch } = useGetGeneralProgressQuery({
		page: filters.page,
		limit: 10,
		specializationId: filters.specialization,
	});

	const stubs: PageWrapperStubs = {
		empty: {
			title: t(Specializations.STUB_EMPTY_PROGRESS_TITLE),
			subtitle: t(Specializations.STUB_EMPTY_PROGRESS_SUBTITLE),
		},
		error: {
			onClick: refetch,
		},
	};

	return (
		<PageWrapper
			shouldVerify
			hasData={Boolean(data?.data?.length)}
			isLoading={isLoading}
			hasError={isError}
			stubs={stubs}
			content={
				<AnalyticPageTemplate
					title={t(Specializations.PROGRESS_TITLE)}
					table={<ProgressSpecializationsTable items={data?.data ?? []} page={filters.page ?? 1} />}
					list={null}
					tooltip={t(Specializations.PROGRESS_TOOLTIP)}
					filters={{
						specialization: filters.specialization,
						page: filters.page,
						limit: 10,
						total: data?.total,
						onChangeSpecialization,
						onChangePage,
						onResetFilters,
						hasFilters,
					}}
				/>
			}
		>
			{({ content }) => content}
		</PageWrapper>
	);
};

export default ProgressSpecializationsPage;
