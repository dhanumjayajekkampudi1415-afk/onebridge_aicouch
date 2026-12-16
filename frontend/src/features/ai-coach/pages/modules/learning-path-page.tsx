import { ModulePage } from '../../components/module-page';
import { getCoachModuleById } from '../../lib/modules';

export default function LearningPathPage() {
  return <ModulePage module={getCoachModuleById('learning-path')!} />;
}
