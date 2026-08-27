import { Link } from 'react-router-dom';
import { GraduationCap, Building2, CreditCard, ShieldCheck, FileBarChart, Megaphone, ArrowRight, CheckCircle2, Lock, BarChart3 } from 'lucide-react';

const features = [
  { icon: Building2, title: 'Multi-Tenant by Department', desc: 'Each department operates as an independent tenant with isolated students, dues, payments, and announcements.' },
  { icon: ShieldCheck, title: 'Role-Based Access Control', desc: 'Three clear roles - Super Admin, Department Executive, and Student - each with strictly scoped permissions.' },
  { icon: CreditCard, title: 'Simulated Payment System', desc: 'Students submit payments with auto-generated references and receipts; executives verify or reject them.' },
  { icon: FileBarChart, title: 'Reports & Analytics', desc: 'Revenue, payment, student, and outstanding-dues reports with interactive charts for every department.' },
  { icon: Megaphone, title: 'Departmental Announcements', desc: 'Executives post announcements visible only to students within their department.' },
  { icon: BarChart3, title: 'Dashboard Analytics', desc: 'Live statistics cards and trend charts give every role a clear operational picture.' },
];

const roles = [
  { title: 'Super Admin', desc: 'Manages all departments, executives, students, sessions, and views platform-wide revenue.', points: ['Create & manage departments', 'Register executives', 'View all payments & reports'] },
  { title: 'Department Executive', desc: 'Manages their own department only - dues, payments, announcements, and reports.', points: ['Create & manage dues', 'Verify student payments', 'Post announcements'] },
  { title: 'Student', desc: 'Accesses only their own records - dues, payment history, receipts, and announcements.', points: ['View & pay departmental dues', 'Download payment receipts', 'Read announcements'] },
];

export function LandingPage() {
  return (
    <div>
      <section className="relative overflow-hidden bg-gradient-to-b from-blue-50 via-white to-white">
        <div className="absolute inset-0 -z-10">
          <div className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-blue-100/60 blur-3xl" />
          <div className="absolute top-40 -left-24 h-72 w-72 rounded-full bg-teal-100/40 blur-3xl" />
        </div>
        <div className="mx-auto max-w-6xl px-4 sm:px-6 pt-16 pb-20 sm:pt-24 sm:pb-28">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700 ring-1 ring-inset ring-blue-600/20"><GraduationCap className="h-3.5 w-3.5" /> Adeseun Ogundoyin Polytechnic, Eruwa</span>
            <h1 className="mt-5 text-3xl font-bold tracking-tight text-gray-900 sm:text-5xl">Departmental Dues <span className="text-blue-600">Management System</span></h1>
            <p className="mt-5 text-base text-gray-600 sm:text-lg leading-relaxed">A multi-tenant web application where every department operates independently - managing its own students, dues, payments, and announcements with strict logical data isolation.</p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link to="/register" className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-blue-700 transition-colors">Get started <ArrowRight className="h-4 w-4" /></Link>
              <Link to="/login" className="inline-flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-6 py-3 text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-colors">Sign in</Link>
            </div>
            <p className="mt-4 text-xs text-gray-400">Demo admin · admin@aope.edu.ng / Admin123@</p>
          </div>
          <div className="mt-16 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {[{ label: 'Departments', value: '5+' }, { label: 'Roles', value: '3' }, { label: 'Data Isolation', value: '100%' }, { label: 'Receipts', value: 'Auto' }].map((s) => (
              <div key={s.label} className="rounded-xl border border-gray-100 bg-white p-5 text-center shadow-sm">
                <p className="text-2xl font-bold text-blue-600">{s.value}</p>
                <p className="mt-1 text-xs font-medium text-gray-500">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-20">
        <div className="mx-auto max-w-2xl text-center"><h2 className="text-2xl font-bold text-gray-900 sm:text-3xl">Everything a department needs</h2><p className="mt-3 text-gray-600">A complete dues management workflow built around secure, isolated multi-tenancy.</p></div>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <div key={f.title} className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-blue-50 text-blue-600"><f.icon className="h-5 w-5" /></div>
              <h3 className="mt-4 text-base font-semibold text-gray-900">{f.title}</h3>
              <p className="mt-1.5 text-sm text-gray-600 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="bg-gray-50 border-y border-gray-100">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-20">
          <div className="mx-auto max-w-2xl text-center"><h2 className="text-2xl font-bold text-gray-900 sm:text-3xl">Three roles, one platform</h2><p className="mt-3 text-gray-600">Each role sees only what it needs - enforced by access control on every request.</p></div>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {roles.map((r) => (
              <div key={r.title} className="rounded-xl bg-white border border-gray-200 p-6 shadow-sm">
                <div className="flex items-center gap-2"><Lock className="h-4 w-4 text-blue-600" /><h3 className="text-base font-semibold text-gray-900">{r.title}</h3></div>
                <p className="mt-2 text-sm text-gray-600">{r.desc}</p>
                <ul className="mt-4 space-y-2">{r.points.map((p) => <li key={p} className="flex items-start gap-2 text-sm text-gray-700"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />{p}</li>)}</ul>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-20">
        <div className="rounded-2xl bg-blue-600 px-6 py-12 text-center shadow-lg sm:px-12">
          <h2 className="text-2xl font-bold text-white sm:text-3xl">Ready to explore the system?</h2>
          <p className="mt-3 text-blue-100">Sign in as a student, executive, or super admin to see role-based access in action.</p>
          <Link to="/login" className="mt-6 inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3 text-sm font-semibold text-blue-600 hover:bg-blue-50 transition-colors">Sign in to your dashboard <ArrowRight className="h-4 w-4" /></Link>
        </div>
      </section>
    </div>
  );
}
