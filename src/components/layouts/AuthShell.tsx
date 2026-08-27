import type { ReactNode } from 'react';
import { Link, Outlet } from 'react-router-dom';
import { GraduationCap, ShieldCheck, BarChart3, Users } from 'lucide-react';

export function AuthShell({ children }: { children?: ReactNode }) {
  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      <div className="flex flex-col justify-center px-4 py-8 sm:px-6 lg:px-12">
        <div className="mx-auto w-full max-w-sm">
          <Link to="/" className="inline-flex items-center gap-2.5 mb-8">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600 text-white"><GraduationCap className="h-5 w-5" /></span>
            <span className="text-sm font-bold text-gray-900">AOP Dues Management</span>
          </Link>
          {children ?? <Outlet />}
        </div>
      </div>
      <div className="relative hidden lg:block bg-gradient-to-br from-blue-600 to-blue-800 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-20 right-20 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
          <div className="absolute bottom-10 left-10 h-72 w-72 rounded-full bg-teal-300/20 blur-3xl" />
        </div>
        <div className="relative flex h-full flex-col justify-center px-12 text-white">
          <h2 className="text-3xl font-bold leading-tight max-w-md">Multi-tenant dues management for every department.</h2>
          <p className="mt-4 text-blue-100 max-w-md">Each department runs independently with its own students, executives, dues, and payments - all behind strict role-based access control.</p>
          <div className="mt-10 space-y-4 max-w-md">
            {[{ icon: ShieldCheck, text: 'Role-based access & department data isolation' }, { icon: Users, text: 'Students, executives & admins in one platform' }, { icon: BarChart3, text: 'Live dashboards, reports & auto-generated receipts' }].map((f) => (
              <div key={f.text} className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/15"><f.icon className="h-5 w-5" /></span>
                <span className="text-sm text-blue-50">{f.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
