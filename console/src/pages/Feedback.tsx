import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Image, Search, Star } from 'lucide-react';
import { api } from '../api';
import { useAuth } from '../auth';
import { Badge, Empty, PageHeader, Spinner, useToast, when } from '../ui';

const STATUS = ['new', 'inProgress', 'resolved'] as const;
const STATUS_LABEL: Record<(typeof STATUS)[number], string> = {
  new: 'Pending', inProgress: 'Reviewed', resolved: 'Resolved',
};
const KIND_LABEL: Record<string, string> = {
  bug: 'Bug report', content: 'Content issue', idea: 'Suggestion', other: 'General feedback',
};
type FeedbackRow = {
  _id: string; kind: string; message: string; rating?: number; status: (typeof STATUS)[number];
  contentRef?: string; appVersion?: string; createdAt: string; reply?: string; screenshotMimeType?: string;
};

export default function Feedback() {
  const qc = useQueryClient();
  const toast = useToast();
  const { can } = useAuth();
  const [statusFilter, setStatusFilter] = useState('new');
  const [kindFilter, setKindFilter] = useState('');
  const [search, setSearch] = useState('');
  const [image, setImage] = useState<{ src: string; mimeType: string } | null>(null);
  const list = useQuery({ queryKey: ['feedback'], queryFn: () => api<FeedbackRow[]>('/feedback') });
  const update = useMutation({
    mutationFn: ({ id, ...body }: { id: string; status?: string; reply?: string }) => api(`/feedback/${id}`, { method: 'PUT', body }),
    onSuccess: () => { toast('ok', 'Saved'); qc.invalidateQueries({ queryKey: ['feedback'] }); qc.invalidateQueries({ queryKey: ['overview'] }); },
    onError: (e: Error) => toast('err', e.message),
  });
  const rows = (list.data || []).filter((f) =>
    (!statusFilter || f.status === statusFilter) &&
    (!kindFilter || f.kind === kindFilter) &&
    (!search.trim() || f.message.toLowerCase().includes(search.trim().toLowerCase())),
  );

  const showScreenshot = async (id: string) => {
    try {
      const result = await api<{ screenshot: string; mimeType: string }>(`/feedback/${id}/screenshot`);
      setImage({ src: `data:${result.mimeType};base64,${result.screenshot}`, mimeType: result.mimeType });
    } catch (e) {
      toast('err', e instanceof Error ? e.message : 'Could not load screenshot');
    }
  };

  return (
    <>
      <PageHeader title="Feedback inbox" subtitle="Bug reports, content corrections and ideas sent from the app" />
      <div className="card mb-4 grid gap-3 p-4 md:grid-cols-[1fr_auto_auto]">
        <label className="relative block">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input className="input pl-9" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search feedback" aria-label="Search feedback" />
        </label>
        <select className="input w-full md:w-auto" value={kindFilter} onChange={(e) => setKindFilter(e.target.value)} aria-label="Filter by category">
          <option value="">All categories</option>
          {Object.entries(KIND_LABEL).map(([kind, label]) => <option key={kind} value={kind}>{label}</option>)}
        </select>
        <select className="input w-full md:w-auto" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} aria-label="Filter by status">
          <option value="">All statuses</option>
          {STATUS.map((status) => <option key={status} value={status}>{STATUS_LABEL[status]}</option>)}
        </select>
      </div>
      <div className="space-y-3">
        {list.isLoading ? <Spinner /> : rows.length === 0 ? <div className="card"><Empty>No feedback matches these filters.</Empty></div> : rows.map((f) => (
          <div key={f._id} className="card p-4">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
              <Badge className="bg-brand-50 text-brand-700 dark:bg-brand-600/20 dark:text-brand-100">{KIND_LABEL[f.kind] || f.kind}</Badge>
              <Badge className="bg-amber-50 text-amber-700 dark:bg-amber-500/20 dark:text-amber-200">{STATUS_LABEL[f.status] || f.status}</Badge>
              {f.contentRef && <code>{f.contentRef}</code>}
              <span>v{f.appVersion || '?'} · {when(f.createdAt)}</span>
              {typeof f.rating === 'number' && <span className="inline-flex items-center gap-1 text-amber-500" aria-label={`${f.rating} out of 5 stars`}>
                {Array.from({ length: 5 }, (_, i) => <Star key={i} size={14} fill={i < f.rating! ? 'currentColor' : 'none'} />)}
                <span className="text-slate-500">{f.rating}/5</span>
              </span>}
              {f.screenshotMimeType && <button type="button" className="btn-ghost inline-flex items-center gap-1" onClick={() => showScreenshot(f._id)}><Image size={14} /> Screenshot</button>}
            </div>
            <p className="mt-2 whitespace-pre-wrap text-sm">{f.message}</p>
            {can('editor') && (
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <select className="input w-auto" value={f.status} onChange={(e) => update.mutate({ id: f._id, status: e.target.value })} aria-label="Status">
                  {STATUS.map((status) => <option key={status} value={status}>{STATUS_LABEL[status]}</option>)}
                </select>
                <input className="input min-w-48 flex-1" placeholder="Internal note / reply" defaultValue={f.reply} onBlur={(e) => e.target.value !== (f.reply || '') && update.mutate({ id: f._id, reply: e.target.value })} />
              </div>
            )}
          </div>
        ))}
      </div>
      {image && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4" role="dialog" aria-modal="true" aria-label="Feedback screenshot" onClick={() => setImage(null)}>
          <div className="card max-h-[90vh] max-w-4xl p-3" onClick={(e) => e.stopPropagation()}>
            <img src={image.src} alt="Screenshot attached to student feedback" className="max-h-[82vh] max-w-full object-contain" />
            <p className="mt-2 text-xs text-slate-500">{image.mimeType}</p>
            <button type="button" className="btn-ghost mt-2" onClick={() => setImage(null)}>Close</button>
          </div>
        </div>
      )}
    </>
  );
}
