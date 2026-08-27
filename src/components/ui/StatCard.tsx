import type { ReactNode } from 'react';
import { classNames, formatCurrency } from '../../lib/utils';

type Tone = 'blue' | 'green' | 'amber' | 'rose' | 'indigo' | 'teal';

const tones: Record<Tone, { bg: string; text: string; ring: string }> = {
  blue: { bg: 'bg-blue-50', text: 'text-blue-600', ring: 'ring-blue-600/10' },
  green: { bg: 'bg-emerald-50', text: 'text-emerald-600', ring: 'ring-emerald-600/10' },
  amber: { bg: 'bg-amber-50', text: 'text-amber-600', ring: 'ring-amber-600/10' },
  rose: { bg: 'bg-rose-50', text: 'text-rose-600', ring: 'ring-rose-600/10' },
  indigo: { bg: 'bg-indigo-50', text: 'text-indigo-600', ring: 'ring-indigo-600/10' },
  teal: { bg: 'bg-teal-50', text: 'text-teal-600', ring: 'ring-teal-600/10' },
};

export function StatCard({ label, value, icon, tone = 'blue', hint, isCurrency }: {
  label: string; value: string | number; icon: ReactNode; tone?: Tone; hint?: string; isCurrency?: boolean;
}) {
  const t = tones[tone];
  const display = isCurrency ? formatCurrency(Number(value)) : value;
  return (
    <div className="rounded-xl bg-white border border-gray-200 p-5 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between">
        <div className="min-w-0">
          <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">{label}</p>
          <p className="mt-2 text-2xl font-bold text-gray-900 truncate">{display}</p>
          {hint && <p className="mt-1 text-xs text-gray-400">{hint}</p>}
        </div>
        <div className={classNames('flex h-11 w-11 items-center justify-center rounded-lg ring-1 ring-inset', t.bg, t.text, t.ring)}>{icon}</div>
      </div>
    </div>
  );
}
