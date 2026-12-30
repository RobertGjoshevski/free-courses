import React from 'react';
import type { LabId } from '../../types/course';
import {
  SoundDialectStudioLab,
  RegisterPolitenessLab,
  FamilyAddressingLab,
  RupiahBargainLab,
} from './SoundAndSocialLabs';
import {
  ShopWarungRoleplayLab,
  WarungOrderBuilderLab,
  SentenceBridgeLab,
  BaliCompassScooterLab,
} from './DailyLifeLabs';
import {
  ChatRomanceSimulatorLab,
  HealthEmergencyLab,
  SlangHumorDecoderLab,
  CultureKasarArenaLab,
} from './StreetAndCultureLabs';

const LAB_COMPONENTS: Record<LabId, React.FC> = {
  'sound-dialect-studio': SoundDialectStudioLab,
  'register-politeness-lab': RegisterPolitenessLab,
  'family-addressing-lab': FamilyAddressingLab,
  'rupiah-bargain-lab': RupiahBargainLab,
  'shop-warung-roleplay': ShopWarungRoleplayLab,
  'warung-order-builder': WarungOrderBuilderLab,
  'sentence-bridge-lab': SentenceBridgeLab,
  'bali-compass-scooter-lab': BaliCompassScooterLab,
  'chat-romance-simulator': ChatRomanceSimulatorLab,
  'health-emergency-lab': HealthEmergencyLab,
  'slang-humor-decoder': SlangHumorDecoderLab,
  'culture-kasar-arena': CultureKasarArenaLab,
};

export const LabRenderer: React.FC<{ labId: LabId }> = ({ labId }) => {
  const Component = LAB_COMPONENTS[labId];
  if (!Component) {
    return null;
  }
  return <Component />;
};

export default LabRenderer;
