import type { AppRoute } from '@/constants/routes.constants';

export interface NavItem {
  key: string;
  label: string;
  href?: AppRoute;
  children?: NavItem[];
}
