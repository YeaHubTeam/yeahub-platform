import { authHandlers } from '@/entities/auth';
import { collectionHandlers } from '@/entities/collection';
import { companyHandlers } from '@/entities/company';
import { featureFlagHandlers } from '@/entities/featureFlag';
import { hhAnalyticsHandlers } from '@/entities/hh';
import { paymentHandlers } from '@/entities/payment';
import { programmingLanguageHandlers } from '@/entities/programmingLanguage';
import { questionHandlers, quizHandlers } from '@/entities/question';
import { interviewHandlers } from '@/entities/quiz';
import { resourcesHandlers } from '@/entities/resource';
import { skillHandlers } from '@/entities/skill';
import { specializationHandlers } from '@/entities/specialization';
import { subscriptionHandlers } from '@/entities/subscription';
import { taskHandlers } from '@/entities/task';
import { topicHandlers } from '@/entities/topic';
import { userHandlers } from '@/entities/user';
import { vacancyHandlers } from '@/entities/vacancy';

import { collectionCreateHandlers } from '@/features/collections/createCollection';
import { collectionDeleteHandlers } from '@/features/collections/deleteCollection';
import { createCompanyHandlers } from '@/features/company/createCompany';
import { setActiveProfileHandlers } from '@/features/profile/setActiveProfile';
import { questionCreateHandlers } from '@/features/question/createQuestion';
import { questionDeleteHandlers } from '@/features/question/deleteQuestion';
import { questionEditHandlers } from '@/features/question/editQuestion';
import { learnQuestionHandlers } from '@/features/quiz/learnQuestion';
import { resetQuestionHandlers } from '@/features/quiz/resetQuestionStudyProgress';
import { skillDeleteHandlers } from '@/features/skill/deleteSkill';
import { specializationCreateHandlers } from '@/features/specialization/createSpecialization';
import { specializationDeleteHandlers } from '@/features/specialization/deleteSpecialization';
import { specializationEditHandlers } from '@/features/specialization/editSpecialization';
import { paymentsIdHandlers } from '@/features/subscriptions/subscribe';
import { taskCreateHandlers } from '@/features/task/createTask';
import { deleteTaskHandlers } from '@/features/task/deleteTask';

export const handlers = [
	...authHandlers,
	...companyHandlers,
	...createCompanyHandlers,
	...paymentHandlers,
	...interviewHandlers,
	...questionHandlers,
	...questionCreateHandlers,
	...questionEditHandlers,
	...collectionHandlers,
	...collectionDeleteHandlers,
	...collectionCreateHandlers,
	...specializationHandlers,
	...featureFlagHandlers,
	...questionDeleteHandlers,
	...skillHandlers,
	...specializationDeleteHandlers,
	...specializationCreateHandlers,
	...specializationEditHandlers,
	...skillDeleteHandlers,
	...subscriptionHandlers,
	...learnQuestionHandlers,
	...resetQuestionHandlers,
	...quizHandlers,
	...resourcesHandlers,
	...userHandlers,
	...topicHandlers,
	...hhAnalyticsHandlers,
	...paymentsIdHandlers,
	...programmingLanguageHandlers,
	...taskHandlers,
	...taskCreateHandlers,
	...deleteTaskHandlers,
	...setActiveProfileHandlers,
	...vacancyHandlers,
];
