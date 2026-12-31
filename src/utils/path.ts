import type { SvgIconComponent } from '@mui/icons-material';
import {
  Calculate as CalculateIcon,
  CardMembership as CardMembershipIcon,
  Dashboard as DashboardIcon,
  FitnessCenter as FitnessCenterIcon,
  Groups as GroupsIcon,
  Settings as SettingsIcon,
  Sports as SportsIcon,
} from '@mui/icons-material';

export interface NavItem {
  labelKey: string;
  path: string;
  Icon: SvgIconComponent;
  exact?: boolean;
}

export const PATH: NavItem[] = [
  {
    labelKey: 'nav.dashboard',
    path: '/admin',
    Icon: DashboardIcon,
    exact: true,
  },
  {
    labelKey: 'nav.couches',
    path: '/admin/couches',
    Icon: SportsIcon,
  },
  {
    labelKey: 'nav.clients',
    path: '/admin/clients',
    Icon: GroupsIcon,
  },
  {
    labelKey: 'nav.exercises',
    path: '/admin/exercises',
    Icon: FitnessCenterIcon,
  },
  {
    labelKey: 'nav.subscriptions',
    path: '/admin/subscriptions',
    Icon: CardMembershipIcon,
  },
  {
    labelKey: 'nav.tools',
    path: '/admin/tools',
    Icon: CalculateIcon,
  },
  {
    labelKey: 'nav.settings',
    path: '/admin/settings',
    Icon: SettingsIcon,
  },
];
