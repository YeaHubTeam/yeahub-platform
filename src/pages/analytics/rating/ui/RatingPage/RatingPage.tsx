import { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { Analytics, i18Namespace, Translation } from '@/shared/config';
import { useAppSelector } from '@/shared/libs';
import { Button } from '@/shared/ui/Button';
import { Card } from '@/shared/ui/Card';
import { Flex } from '@/shared/ui/Flex';

import { getProfileId, getSpecializationId } from '@/entities/profile';
import {
	useGetRatingsStatsQuery,
	useGetRatingsQuery,
	useGetProfilePositionQuery,
} from '@/entities/rating';
import { SpecializationSelect } from '@/entities/specialization';

import { PageWrapper, PageWrapperStubs } from '@/widgets/PageWrapper';

import { RatingStatsTooltip } from '../RatingStatsTooltip/RatingStatsTooltip';
import { RatingTable } from '../RatingTable/RatingTable';

export const RatingPage = () => {
	const { t } = useTranslation([i18Namespace.analytics, i18Namespace.translation]);
	const specializationId = useAppSelector(getSpecializationId);
	const profileId = useAppSelector(getProfileId);

	const [page, setPage] = useState(1);
	const [selectedSpecializationId, setSelectedSpecializationId] = useState(specializationId);

	const { data: stats, isError: isErrorStats } = useGetRatingsStatsQuery({
		type: 'questions',
		specializationId: selectedSpecializationId,
	});

	const { data: rating, isError: isErrorRating } = useGetRatingsQuery({
		type: 'questions',
		specializationId: selectedSpecializationId,
		limit: 10,
		page,
	});

	const isErorStub = isErrorStats && isErrorRating;

	const { data: profileRating } = useGetProfilePositionQuery(profileId, { skip: !profileId });

	const hasFilters = selectedSpecializationId !== specializationId || page !== 1;

	const onChangeSpecialization = (value: number | number[]) => {
		const id = Array.isArray(value) ? value[0] : value;

		if (id !== undefined) {
			setSelectedSpecializationId(id);
			setPage(1);
		}
	};

	const resetFilter = () => {
		setSelectedSpecializationId(specializationId);
		setPage(1);
	};

	const stubs: PageWrapperStubs = {
		empty: {
			title: t(Analytics.RATING_STUB_EMPTY_TITLE),
			subtitle: t(Analytics.RATING_STUB_EMPTY_SUBTITLE),
		},
	};

	return (
		<PageWrapper
			stubs={stubs}
			hasError={isErorStub}
			hasData={!!rating?.data.length}
			content={
				<RatingTable
					ratings={rating?.data ?? []}
					profileRating={selectedSpecializationId === specializationId ? profileRating : undefined}
					allQuestions={stats?.allQuestions}
				/>
			}
			paginationOptions={{
				page,
				limit: 10,
				total: rating?.total ?? 0,
				onChangePage: setPage,
			}}
		>
			{({ content, pagination }) => (
				<Card
					title={t(Analytics.RATING_TITLE, { specialization: stats?.specialization.title ?? '' })}
					headerAction={stats && <RatingStatsTooltip stats={stats} />}
				>
					<Flex direction="column" gap="16">
						<Flex gap="12" align="center">
							<SpecializationSelect
								value={selectedSpecializationId}
								onChange={onChangeSpecialization}
							/>

							{hasFilters && (
								<Button variant="outline" onClick={resetFilter}>
									{t(Translation.STUB_FILTER_SUBMIT, { ns: i18Namespace.translation })}
								</Button>
							)}
						</Flex>

						{content}
						{pagination}
					</Flex>
				</Card>
			)}
		</PageWrapper>
	);
};
