import { Link, Outlet } from 'react-router-dom';
import { GraduationCap } from 'lucide-react';

export function PublicLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <header className="sticky top-0 z-30 border-b border-gray-100 bg-white/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <Link to="/" className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600 text-white"><GraduationCap className="h-5 w-5" /></span>
            <span className="text-sm font-bold text-gray-900">AOP Dues Management</span>
          </Link>
          <nav className="flex items-center gap-1 sm:gap-2">
            <Link to="/login" className="rounded-lg px-3 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100">Sign in</Link>
            <Link to="/register" className="rounded-lg bg-blue-600 px-3 py-2 text-sm font-medium text-white hover:bg-blue-700 transition-colors">Register</Link>
          </nav>
        </div>
      </header>
      <main className="flex-1"><Outlet /></main>
      <footer className="border-t border-gray-100 bg-gray-50">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-8 text-center text-sm text-gray-500">
          <p>Departmental Dues Management System</p>
          <p className="mt-1 text-xs text-gray-400">Adeseun Ogundoyin Polytechnic, Eruwa · Final Year Project</p>
        </div>
      </footer>
    </div>
  );
}
