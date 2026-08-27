import type { ReactNode } from 'react';
import { ChevronLeft, ChevronRight, Search } from 'lucide-react';
import { Input } from './Input';
import { Button } from './Button';
import { totalPages } from '../../lib/utils';

interface Column<T> { key: string; header: string; render?: (row: T) => ReactNode; }

interface DataTableProps<T> {
  columns: Column<T>[]; rows: T[]; loading?: boolean; empty?: ReactNode;
  rowKey: (row: T) => string; page: number; pageSize: number; total: number; onPageChange: (page: number) => void;
}

export function DataTable<T>({ columns, rows, loading, empty, rowKey, page, pageSize, total, onPageChange }: DataTableProps<T>) {
  const pages = totalPages(total, pageSize);
  return (
    <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200">
              {columns.map((c) => <th key={c.key} className="px-4 py-3 text-left font-semibold text-gray-600 whitespace-nowrap">{c.header}</th>)}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {loading ? Array.from({ length: 5 }).map((_, i) => (
              <tr key={i}>{columns.map((c) => <td key={c.key} className="px-4 py-3.5"><div className="h-4 w-full max-w-[160px] animate-pulse rounded bg-gray-200" /></td>)}</tr>
            )) : rows.length === 0 ? (
              <tr><td colSpan={columns.length} className="px-4 py-12 text-center text-gray-500">{empty || 'No records found'}</td></tr>
            ) : rows.map((row) => (
              <tr key={rowKey(row)} className="hover:bg-gray-50 transition-colors">
                {columns.map((c) => <td key={c.key} className="px-4 py-3.5 text-gray-700 whitespace-nowrap">{c.render ? c.render(row) : String((row as Record<string, unknown>)[c.key] ?? '-')}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {total > pageSize && (
        <div className="flex items-center justify-between border-t border-gray-100 px-4 py-3">
          <p className="text-xs text-gray-500">Showing {(page - 1) * pageSize + 1}-{Math.min(page * pageSize, total)} of {total}</p>
          <div className="flex items-center gap-1">
            <Button size="sm" variant="outline" onClick={() => onPageChange(page - 1)} disabled={page <= 1}><ChevronLeft className="h-4 w-4" /></Button>
            <span className="px-3 text-xs font-medium text-gray-600">{page} / {pages}</span>
            <Button size="sm" variant="outline" onClick={() => onPageChange(page + 1)} disabled={page >= pages}><ChevronRight className="h-4 w-4" /></Button>
          </div>
        </div>
      )}
    </div>
  );
}

export function SearchInput({ value, onChange, placeholder = 'Search...' }: { value: string; onChange: (v: string) => void; placeholder?: string }) {
  return <div className="w-full sm:w-64"><Input value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} leftIcon={<Search className="h-4 w-4" />} /></div>;
}
