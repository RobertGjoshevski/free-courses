import React from 'react';
import type { LabId } from '../../types/course';
import {
  CyrillicTrainerLab,
  GenderArticleBuilderLab,
  GreetingRegisterLab,
  NumberDenarMarketLab,
} from './ScriptAndSoundLabs';
import {
  CityDirectionsCompassLab,
  FoodDietaryBuilderLab,
  SentenceBuilderLab,
  VerbConjugationStudioLab,
} from './GrammarLabs';
import {
  CultureSeasonChallengeLab,
  HealthEmergencyCardLab,
  HomeShoppingRoleplayLab,
  WorkAdminRoleplayLab,
} from './SurvivalLabs';

export const LabRenderer: React.FC<{ labId: LabId }> = ({ labId }) => {
  switch (labId) {
    case 'cyrillic-trainer':
      return <CyrillicTrainerLab />;
    case 'greeting-register-lab':
      return <GreetingRegisterLab />;
    case 'gender-article-builder':
      return <GenderArticleBuilderLab />;
    case 'number-denar-market-lab':
      return <NumberDenarMarketLab />;
    case 'verb-conjugation-studio':
      return <VerbConjugationStudioLab />;
    case 'food-dietary-builder':
      return <FoodDietaryBuilderLab />;
    case 'city-directions-compass':
      return <CityDirectionsCompassLab />;
    case 'sentence-builder-lab':
      return <SentenceBuilderLab />;
    case 'home-shopping-roleplay':
      return <HomeShoppingRoleplayLab />;
    case 'health-emergency-card':
      return <HealthEmergencyCardLab />;
    case 'work-admin-roleplay':
      return <WorkAdminRoleplayLab />;
    case 'culture-season-challenge':
      return <CultureSeasonChallengeLab />;
    default: {
      const exhaustiveCheck: never = labId;
      return (
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400">
          Lab tidak ditemukan: {String(exhaustiveCheck)}
        </div>
      );
    }
  }
};
