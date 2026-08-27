import type { Role } from './types';
import type { LucideIcon } from 'lucide-react';
import {
  LayoutDashboard, Building2, Users, GraduationCap, CreditCard, FileBarChart,
  Megaphone, Settings, BookOpen, Receipt, UserCircle,
} from 'lucide-react';

export interface NavItem { to: string; label: string; icon: LucideIcon; }

export const NAV: Record<Role, NavItem[]> = {
  super_admin: [
    { to: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { to: '/admin/departments', label: 'Departments', icon: Building2 },
    { to: '/admin/executives', label: 'Executives', icon: Users },
    { to: '/admin/students', label: 'Students', icon: GraduationCap },
    { to: '/admin/payments', label: 'Payments', icon: CreditCard },
    { to: '/admin/reports', label: 'Reports', icon: FileBarChart },
    { to: '/admin/settings', label: 'Settings', icon: Settings },
  ],
  executive: [
    { to: '/exec/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { to: '/exec/students', label: 'Students', icon: GraduationCap },
    { to: '/exec/dues', label: 'Dues', icon: BookOpen },
    { to: '/exec/payments', label: 'Payments', icon: CreditCard },
    { to: '/exec/reports', label: 'Reports', icon: FileBarChart },
    { to: '/exec/announcements', label: 'Announcements', icon: Megaphone },
    { to: '/exec/profile', label: 'Profile', icon: UserCircle },
  ],
  student: [
    { to: '/student/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { to: '/student/dues', label: 'My Dues', icon: BookOpen },
    { to: '/student/payments', label: 'Payment History', icon: CreditCard },
    { to: '/student/receipts', label: 'Receipts', icon: Receipt },
    { to: '/student/announcements', label: 'Announcements', icon: Megaphone },
    { to: '/student/profile', label: 'Profile', icon: UserCircle },
  ],
};

export const ROLE_LABELS: Record<Role, string> = {
  super_admin: 'Super Admin', executive: 'Department Executive', student: 'Student',
};

export const ROLE_HOMES: Record<Role, string> = {
  super_admin: '/admin/dashboard', executive: '/exec/dashboard', student: '/student/dashboard',
};
