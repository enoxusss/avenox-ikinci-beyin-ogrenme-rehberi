import { Module } from '../types/academy';
import { module1Foundations } from './module1-foundations';
import { module2Videos } from './module2-videos';
import { module3Architecture } from './module3-architecture';
import { module4Ecosystem } from './module4-ecosystem';
import { module5Setup } from './module5-codex';
import { module6Agents } from './module6-agents';
import { module7Operations } from './module7-operations';
import { module8Myths } from './module8-myths';
import { module9CentralBrain } from './module9-central-brain';
import { module10VeriCek } from './module10-veri-cek';
import { module11Packages } from './module11-packages';
import { module12ModelContext } from './module12-model-context';
import { module13Learning } from './module13-learning';
import { module14Sessions } from './module14-sessions';
import { module15Security } from './module15-security';
import { module16InstallLab } from './module16-install-lab';

/**
 * Display order. Module ids stay stable (progress, notes and quiz scores in
 * localStorage are keyed by id); the visible module number follows this order,
 * so the myths module stays last.
 */
const ORDERED: Module[] = [
  module1Foundations,
  module2Videos,
  module3Architecture,
  module4Ecosystem,
  module5Setup,
  module16InstallLab,
  module6Agents,
  module9CentralBrain,
  module10VeriCek,
  module13Learning,
  module14Sessions,
  module11Packages,
  module12ModelContext,
  module7Operations,
  module15Security,
  module8Myths,
];

export const MODULES: Module[] = ORDERED.map((m, i) => ({ ...m, number: i + 1 }));
