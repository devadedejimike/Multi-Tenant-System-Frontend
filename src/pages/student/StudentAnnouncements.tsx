import { Megaphone } from 'lucide-react';
import { announcementApi } from '../../lib/services';
import type { Announcement } from '../../lib/types';
import { useApi } from '../../hooks/useApi';
import { useSearch } from '../../hooks/useSearch';
import { PageHeader, EmptyState } from '../../components/ui/Feedback';
import { Card } from '../../components/ui/Card';
import { SearchInput } from '../../components/ui/DataTable';
import { relativeTime } from '../../lib/utils';

export function StudentAnnouncements() {
  const { data, loading } = useApi<Announcement[]>(() => announcementApi.list(), []);
  const search = useSearch<Announcement>(data, (a, q) => a.title.toLowerCase().includes(q) || a.message.toLowerCase().includes(q));

  return (
    <section>
      <PageHeader title="Announcements" subtitle="Latest announcements from your department" />
      <Card className="p-4 mb-4"><SearchInput value={search.query} onChange={(v) => { search.setQuery(v); search.setPage(1); }} placeholder="Search announcements..." /></Card>
      {loading ? (
        <div className="grid gap-4 sm:grid-cols-2">{Array.from({ length: 4 }).map((_, i) => <Card key={i} className="p-5"><div className="h-24 animate-pulse rounded bg-gray-200" /></Card>)}</div>
      ) : (data || []).length === 0 ? (
        <EmptyState icon={<Megaphone className="h-6 w-6" />} title="No announcements" description="Your department hasn't posted any announcements yet." />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          {(data || []).map((a) => (
            <Card key={a._id} className="p-5">
              <div className="flex items-center gap-2"><Megaphone className="h-5 w-5 text-blue-600" /><h3 className="text-sm font-semibold text-gray-900">{a.title}</h3></div>
              <p className="mt-3 text-sm text-gray-600 leading-relaxed">{a.message}</p>
              <p className="mt-4 text-xs text-gray-400">{relativeTime(a.createdAt)}</p>
            </Card>
          ))}
        </div>
      )}
    </section>
  );
}
