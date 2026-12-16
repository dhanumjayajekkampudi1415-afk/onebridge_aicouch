import { ModulePage } from '../../components/module-page';
import { getCoachModuleById } from '../../lib/modules';

export default function ResourcesPage() {
  return <ModulePage module={getCoachModuleById('resources')!} />;
}
