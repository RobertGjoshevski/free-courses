import React from 'react';
import { LabId } from '../../types/course';
import { EcosystemFlowLab, AxleWeightSimulator } from './EcosystemAndEquipmentLabs';
import { HosSimulatorLab, UsMarketMapLab } from './ComplianceAndMarketLabs';
import { MockLoadBoardLab, MockTmsBoardLab } from './SoftwareLabs';
import { RateConAuditGame, ProfitRpmCalculator, NegotiationSimulator } from './WorkflowAndMoneyLabs';
import {
  FactoringComparisonLab,
  ScamDetectorLab,
  CareerIncomeChartLab,
  AgencyScalingCalculator,
} from './FinanceAndCareerLabs';

export const LabRenderer: React.FC<{ labId: LabId }> = ({ labId }) => {
  switch (labId) {
    case 'ecosystem-flow':
      return <EcosystemFlowLab />;
    case 'axle-weight-sim':
      return <AxleWeightSimulator />;
    case 'hos-simulator':
      return <HosSimulatorLab />;
    case 'us-market-map':
      return <UsMarketMapLab />;
    case 'mock-load-board':
      return <MockLoadBoardLab />;
    case 'mock-tms-board':
      return <MockTmsBoardLab />;
    case 'rate-con-audit':
      return <RateConAuditGame />;
    case 'profit-rpm-calc':
      return <ProfitRpmCalculator />;
    case 'negotiation-sim':
      return <NegotiationSimulator />;
    case 'factoring-comparison':
      return <FactoringComparisonLab />;
    case 'scam-detector':
      return <ScamDetectorLab />;
    case 'career-income-chart':
      return <CareerIncomeChartLab />;
    case 'agency-scaling-calc':
      return <AgencyScalingCalculator />;
    default:
      return null;
  }
};
