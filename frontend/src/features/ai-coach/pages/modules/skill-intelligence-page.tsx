import { ModulePage } from '../../components/module-page';
import { getCoachModuleById } from '../../lib/modules';

export default function SkillIntelligencePage() {
  return <ModulePage module={getCoachModuleById('skill-intelligence')!} />;
}
