import { Fragment } from 'react';
import { Link } from 'react-router';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';
import { COACH_BASE_PATH } from '../lib/modules';

interface Crumb {
  label: string;
  to?: string;
}

/** Feature-specific crumbs composed from the shared breadcrumb primitives. */
export function CoachBreadcrumb({ items }: { items: Crumb[] }) {
  const crumbs: Crumb[] = [{ label: 'AI Coach', to: COACH_BASE_PATH }, ...items];

  return (
    <Breadcrumb className="mb-4 text-xs">
      <BreadcrumbList>
        {crumbs.map((crumb, index) => (
          <Fragment key={`${crumb.label}-${index}`}>
            {index > 0 && <BreadcrumbSeparator />}
            <BreadcrumbItem>
              {crumb.to ? (
                <BreadcrumbLink asChild>
                  <Link to={crumb.to}>{crumb.label}</Link>
                </BreadcrumbLink>
              ) : (
                <BreadcrumbPage>{crumb.label}</BreadcrumbPage>
              )}
            </BreadcrumbItem>
          </Fragment>
        ))}
      </BreadcrumbList>
    </Breadcrumb>
  );
}
