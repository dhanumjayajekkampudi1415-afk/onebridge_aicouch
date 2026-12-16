import { ModulePage } from '../../components/module-page';
import { getCoachModuleById } from '../../lib/modules';

export default function CareerAssistantPage() {
  return <ModulePage module={getCoachModuleById('career-assistant')!} />;
}
