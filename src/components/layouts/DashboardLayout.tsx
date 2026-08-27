import { ReactNode, useState } from 'react';
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { NAV, ROLE_LABELS, ROLE_HOMES } from '../../lib/nav';
import { Avatar } from '../ui/Avatar';
import { classNames, getId } from '../../lib/utils';
import { LogOut, ChevronDown, Menu, X, GraduationCap } from 'lucide-react';

export function DashboardLayout({ children }: { children?: ReactNode }) {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  if (!user) return null;
  const items = NAV[user.role];
  const home = ROLE_HOMES[user.role];
  const deptId = getId(user.department);

  const handleLogout = () => { logout(); navigate('/login'); };

  const SidebarContent = () => (
    <div className="flex h-full flex-col">
      <div className="flex h-16 items-center gap-2.5 px-5 border-b border-gray-100">
        <Link to={home} className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600 text-white"><GraduationCap className="h-5 w-5" /></span>
          <div className="leading-tight">
            <p className="text-sm font-bold text-gray-900">AOP Dues</p>
            <p className="text-[10px] text-gray-500 uppercase tracking-wide">{ROLE_LABELS[user.role]}</p>
          </div>
        </Link>
      </div>
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {items.map((item) => (
          <NavLink key={item.to} to={item.to} onClick={() => setSidebarOpen(false)}
            className={({ isActive }) => classNames('flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors', isActive ? 'bg-blue-50 text-blue-700' : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900')}>
            <item.icon className="h-5 w-5 shrink-0" /><span>{item.label}</span>
          </NavLink>
        ))}
      </nav>
      <div className="border-t border-gray-100 p-3">
        <button onClick={handleLogout} className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-gray-600 hover:bg-rose-50 hover:text-rose-700 transition-colors"><LogOut className="h-5 w-5" /> Sign out</button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 bg-white border-r border-gray-200 lg:block"><SidebarContent /></aside>
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-gray-900/50" onClick={() => setSidebarOpen(false)} />
          <aside className="absolute inset-y-0 left-0 w-64 bg-white animate-slide-in">
            <button onClick={() => setSidebarOpen(false)} className="absolute right-3 top-4 text-gray-400 hover:text-gray-600"><X className="h-5 w-5" /></button>
            <SidebarContent />
          </aside>
        </div>
      )}
      <div className="lg:pl-64">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b border-gray-200 bg-white/80 px-4 backdrop-blur-md sm:px-6">
          <div className="flex items-center gap-3">
            <button onClick={() => setSidebarOpen(true)} className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 lg:hidden" aria-label="Open menu"><Menu className="h-5 w-5" /></button>
            <div className="hidden sm:block">
              <p className="text-sm font-medium text-gray-900">{items.find((i) => location.pathname.startsWith(i.to))?.label || 'Dashboard'}</p>
              <p className="text-xs text-gray-400">{new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</p>
            </div>
          </div>
          <div className="relative">
            <button onClick={() => setMenuOpen((o) => !o)} className="flex items-center gap-2 rounded-lg p-1.5 pr-2 hover:bg-gray-100 transition-colors">
              <Avatar name={`${user.firstName} ${user.lastName}`} first={user.firstName} last={user.lastName} size="sm" />
              <span className="hidden sm:block text-sm font-medium text-gray-700 max-w-[140px] truncate">{user.firstName} {user.lastName}</span>
              <ChevronDown className="h-4 w-4 text-gray-400" />
            </button>
            {menuOpen && (
              <>
                <div className="fixed inset-0 z-10" onClick={() => setMenuOpen(false)} />
                <div className="absolute right-0 mt-2 w-56 rounded-xl border border-gray-200 bg-white p-1.5 shadow-lg z-20 animate-scale-in">
                  <div className="px-3 py-2 border-b border-gray-100 mb-1">
                    <p className="text-sm font-semibold text-gray-900">{user.firstName} {user.lastName}</p>
                    <p className="text-xs text-gray-500 truncate">{user.email}</p>
                    {deptId && <p className="text-xs text-gray-400 mt-0.5">{deptId}</p>}
                  </div>
                  <Link to={user.role === 'student' ? '/student/profile' : user.role === 'executive' ? '/exec/profile' : '/admin/settings'} onClick={() => setMenuOpen(false)} className="block rounded-lg px-3 py-2 text-sm text-gray-700 hover:bg-gray-50">My Profile</Link>
                  <button onClick={handleLogout} className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-rose-600 hover:bg-rose-50"><LogOut className="h-4 w-4" /> Sign out</button>
                </div>
              </>
            )}
          </div>
        </header>
        <main className="p-4 sm:p-6 lg:p-8 animate-fade-in">{children ?? <Outlet />}</main>
      </div>
    </div>
  );
}
