import React from 'react';
import { LabId } from '../../types/course';
import {
  ScanCycleSimLab,
  IoWiringExplorerLab,
  TiaProjectTreeLab,
} from './FundamentalsLabs';
import {
  LadderSandboxLab,
  BlockMemoryLab,
  SclStateMachineLab,
} from './LogicAndCodeLabs';
import {
  AnalogScalingLab,
  PidTunerLab,
  ProfinetTroubleshooterLab,
} from './AnalogAndNetworkLabs';
import {
  ProjectDetectiveLab,
  OnlineDownloadSimLab,
  DiagnosticsDecoderLab,
  HmiDriveLab,
  SafetyInterlockLab,
} from './FactoryOpsAndSafetyLabs';

interface LabRendererProps {
  labId: LabId;
}

export const LabRenderer: React.FC<LabRendererProps> = ({ labId }) => {
  switch (labId) {
    case 'scan-cycle-sim':
      return <ScanCycleSimLab />;
    case 'io-wiring-explorer':
      return <IoWiringExplorerLab />;
    case 'tia-project-tree':
      return <TiaProjectTreeLab />;
    case 'ladder-sandbox':
      return <LadderSandboxLab />;
    case 'block-memory-lab':
      return <BlockMemoryLab />;
    case 'scl-state-machine':
      return <SclStateMachineLab />;
    case 'analog-scaling-lab':
      return <AnalogScalingLab />;
    case 'pid-tuner-lab':
      return <PidTunerLab />;
    case 'profinet-troubleshooter':
      return <ProfinetTroubleshooterLab />;
    case 'project-detective':
      return <ProjectDetectiveLab />;
    case 'online-download-sim':
      return <OnlineDownloadSimLab />;
    case 'diagnostics-decoder':
      return <DiagnosticsDecoderLab />;
    case 'hmi-drive-lab':
      return <HmiDriveLab />;
    case 'safety-interlock-lab':
      return <SafetyInterlockLab />;
    default:
      return null;
  }
};
