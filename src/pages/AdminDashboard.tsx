import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Inbox,
  FileSpreadsheet,
  Users,
  Search,
  LogOut,
  Trash2,
  RefreshCw,
  Mail,
  Phone,
  Building2,
  MapPin,
  CalendarDays,
  Tag,
  X,
  UserPlus,
  Copy,
  Check,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/lib/auth';
import { StatusMessage } from '@/components/ContactBlocks';

type Tab = 'inquiries' | 'quotes' | 'team';

type Status = 'new' | 'in_progress' | 'done';

interface Inquiry {
  id: string;
  name: string;
  company: string | null;
  email: string;
  phone: string | null;
  inquiry_type: string;
  message: string;
  status: Status;
  notes: string | null;
  created_at: string;
}

interface Quote {
  id: string;
  name: string;
  company: string | null;
  email: string;
  phone: string | null;
  service_type: string;
  product_description: string;
  quantity: string | null;
  destination: string | null;
  incoterm: string | null;
  target_date: string | null;
  message: string | null;
  status: Status;
  notes: string | null;
  created_at: string;
}

interface TeamMember {
  email: string;
  role: string;
  active: boolean;
  created_at: string;
}

const STATUS_META: Record<Status, { label: string; cls: string }> = {
  new: { label: 'New', cls: 'bg-blue-50 text-blue-800 ring-blue-200' },
  in_progress: { label: 'In Progress', cls: 'bg-amber-50 text-amber-800 ring-amber-200' },
  done: { label: 'Done', cls: 'bg-brand-50 text-brand-800 ring-brand-200' },
};

function formatDate(iso: string): string {
  return new Date(iso).toLocaleString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export default function AdminDashboard() {
  const { session, isAdmin, loading: authLoading, signOut } = useAuth();
  const [tab, setTab] = useState<Tab>('inquiries');
  const [search, setSearch] = useState('');

  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [quotes, setQuotes] = useState<Quote[]>([]);
  const [team, setTeam] = useState<TeamMember[]>([]);
  const [loadingData, setLoadingData] = useState(true);
  const [loadError, setLoadError] = useState('');

  const [selected, setSelected] = useState<{ type: 'inquiry' | 'quote'; id: string } | null>(null);

  const loadAll = useCallback(async () => {
    setLoadingData(true);
    setLoadError('');
    const [inqRes, quoteRes, teamRes] = await Promise.all([
      supabase.from('contact_inquiries').select('*').order('created_at', { ascending: false }),
      supabase.from('quote_requests').select('*').order('created_at', { ascending: false }),
      supabase.rpc('list_team'),
    ]);
    if (inqRes.error || quoteRes.error || teamRes.error) {
      setLoadError('Could not load dashboard data. Please refresh and try again.');
      setLoadingData(false);
      return;
    }
    setInquiries((inqRes.data ?? []) as Inquiry[]);
    setQuotes((quoteRes.data ?? []) as Quote[]);
    setTeam((teamRes.data ?? []) as TeamMember[]);
    setLoadingData(false);
  }, []);

  useEffect(() => {
    if (!authLoading && session && isAdmin) {
      loadAll();
    }
  }, [authLoading, session, isAdmin, loadAll]);

  const filteredInquiries = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return inquiries;
    return inquiries.filter((i) =>
      [i.name, i.company, i.email, i.phone, i.inquiry_type, i.message]
        .filter(Boolean)
        .some((f) => (f as string).toLowerCase().includes(q))
    );
  }, [inquiries, search]);

  const filteredQuotes = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return quotes;
    return quotes.filter((r) =>
      [r.name, r.company, r.email, r.phone, r.service_type, r.product_description, r.destination, r.message]
        .filter(Boolean)
        .some((f) => (f as string).toLowerCase().includes(q))
    );
  }, [quotes, search]);

  const selectedInquiry =
    selected?.type === 'inquiry' ? inquiries.find((i) => i.id === selected.id) : undefined;
  const selectedQuote =
    selected?.type === 'quote' ? quotes.find((r) => r.id === selected.id) : undefined;

  if (authLoading) {
    return <CenterNote text="Loading…" />;
  }
  if (!session || !isAdmin) {
    return (
      <CenterNote text="You need to sign in as a team member to view this page.">
        <Link to="/admin/login" className="btn-primary mt-6">
          Go to Sign In
        </Link>
      </CenterNote>
    );
  }

  const newCount = inquiries.filter((i) => i.status === 'new').length;
  const newQuoteCount = quotes.filter((r) => r.status === 'new').length;

  return (
    <div className="bg-neutralbg pb-20 pt-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="eyebrow">Admin Dashboard</p>
            <h1 className="mt-2 text-2xl font-bold tracking-tight text-brand-900 sm:text-3xl">
              Submissions &amp; Team
            </h1>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={loadAll}
              disabled={loadingData}
              className="inline-flex items-center gap-2 rounded-md border border-neutral-300 bg-white px-4 py-2.5 text-sm font-medium text-neutral-700 transition-colors hover:bg-neutral-50 disabled:opacity-60"
            >
              <RefreshCw className={`h-4 w-4 ${loadingData ? 'animate-spin' : ''}`} />
              Refresh
            </button>
            <button
              type="button"
              onClick={signOut}
              className="inline-flex items-center gap-2 rounded-md border border-neutral-300 bg-white px-4 py-2.5 text-sm font-medium text-neutral-700 transition-colors hover:bg-neutral-50"
            >
              <LogOut className="h-4 w-4" />
              Sign Out
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="mt-8 flex flex-wrap gap-2">
          <TabButton
            active={tab === 'inquiries'}
            onClick={() => {
              setTab('inquiries');
              setSelected(null);
            }}
            icon={<Inbox className="h-4 w-4" />}
            label={`Inquiries (${inquiries.length})`}
            badge={newCount}
          />
          <TabButton
            active={tab === 'quotes'}
            onClick={() => {
              setTab('quotes');
              setSelected(null);
            }}
            icon={<FileSpreadsheet className="h-4 w-4" />}
            label={`Quote Requests (${quotes.length})`}
            badge={newQuoteCount}
          />
          <TabButton
            active={tab === 'team'}
            onClick={() => {
              setTab('team');
              setSelected(null);
            }}
            icon={<Users className="h-4 w-4" />}
            label={`Team (${team.length})`}
          />
        </div>

        {loadError && (
          <div className="mt-6">
            <StatusMessage tone="error" title="Load failed" text={loadError} />
          </div>
        )}

        {tab !== 'team' && (
          <div className="relative mt-6 max-w-md">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search name, company, email, message…"
              className="input-field !pl-10"
              aria-label="Search submissions"
            />
          </div>
        )}

        {loadingData ? (
          <div className="mt-10 rounded-lg bg-white p-10 text-center text-sm text-neutral-500 shadow-sm">
            Loading submissions…
          </div>
        ) : (
          <div className="mt-6">
            {tab === 'inquiries' && (
              <InquiryList
                items={filteredInquiries}
                selectedId={selected?.type === 'inquiry' ? selected.id : undefined}
                onSelect={(id) => setSelected({ type: 'inquiry', id })}
              />
            )}
            {tab === 'quotes' && (
              <QuoteList
                items={filteredQuotes}
                selectedId={selected?.type === 'quote' ? selected.id : undefined}
                onSelect={(id) => setSelected({ type: 'quote', id })}
              />
            )}
            {tab === 'team' && <TeamTab team={team} onChanged={loadAll} />}
          </div>
        )}
      </div>

      {/* Detail drawer */}
      {selectedInquiry && (
        <InquiryDrawer
          item={selectedInquiry}
          onClose={() => setSelected(null)}
          onChanged={loadAll}
        />
      )}
      {selectedQuote && (
        <QuoteDrawer item={selectedQuote} onClose={() => setSelected(null)} onChanged={loadAll} />
      )}
    </div>
  );
}

function TabButton({
  active,
  onClick,
  icon,
  label,
  badge,
}: {
  active: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  label: string;
  badge?: number;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`inline-flex items-center gap-2 rounded-md px-4 py-2.5 text-sm font-medium transition-colors ${
        active
          ? 'bg-brand-800 text-white shadow-sm'
          : 'bg-white text-neutral-700 ring-1 ring-black/5 hover:bg-neutral-50'
      }`}
    >
      {icon}
      {label}
      {badge != null && badge > 0 && (
        <span
          className={`inline-flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-xs font-semibold ${
            active ? 'bg-white text-brand-900' : 'bg-brand-800 text-white'
          }`}
        >
          {badge}
        </span>
      )}
    </button>
  );
}

function CenterNote({ text, children }: { text: string; children?: React.ReactNode }) {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center bg-neutralbg px-4 pt-20 text-center">
      <p className="text-sm text-neutral-600">{text}</p>
      {children}
    </div>
  );
}

function StatusBadge({ status }: { status: Status }) {
  const meta = STATUS_META[status];
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1 ${meta.cls}`}
    >
      {meta.label}
    </span>
  );
}

function EmptyState({ text }: { text: string }) {
  return (
    <div className="rounded-lg bg-white p-12 text-center shadow-sm">
      <Inbox className="mx-auto h-8 w-8 text-neutral-300" />
      <p className="mt-3 text-sm text-neutral-500">{text}</p>
    </div>
  );
}

function InquiryList({
  items,
  selectedId,
  onSelect,
}: {
  items: Inquiry[];
  selectedId?: string;
  onSelect: (id: string) => void;
}) {
  if (items.length === 0) return <EmptyState text="No inquiries match your search." />;
  return (
    <div className="overflow-hidden rounded-lg bg-white shadow-sm ring-1 ring-black/5">
      <ul className="divide-y divide-neutral-100">
        {items.map((i) => (
          <li key={i.id}>
            <button
              type="button"
              onClick={() => onSelect(i.id)}
              className={`flex w-full items-start justify-between gap-4 px-6 py-4 text-left transition-colors hover:bg-neutral-50 ${
                selectedId === i.id ? 'bg-brand-50' : ''
              }`}
            >
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-sm font-semibold text-brand-900">{i.name}</span>
                  {i.company && (
                    <span className="text-xs text-neutral-500">— {i.company}</span>
                  )}
                  <StatusBadge status={i.status} />
                </div>
                <p className="mt-1 truncate text-sm text-neutral-600">{i.message}</p>
                <p className="mt-1 text-xs text-neutral-400">{formatDate(i.created_at)}</p>
              </div>
              <span className="flex-shrink-0 rounded-md bg-neutralbg px-2.5 py-1 text-xs font-medium text-sage-600">
                {i.inquiry_type}
              </span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

function QuoteList({
  items,
  selectedId,
  onSelect,
}: {
  items: Quote[];
  selectedId?: string;
  onSelect: (id: string) => void;
}) {
  if (items.length === 0) return <EmptyState text="No quote requests match your search." />;
  return (
    <div className="overflow-hidden rounded-lg bg-white shadow-sm ring-1 ring-black/5">
      <ul className="divide-y divide-neutral-100">
        {items.map((r) => (
          <li key={r.id}>
            <button
              type="button"
              onClick={() => onSelect(r.id)}
              className={`flex w-full items-start justify-between gap-4 px-6 py-4 text-left transition-colors hover:bg-neutral-50 ${
                selectedId === r.id ? 'bg-brand-50' : ''
              }`}
            >
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-sm font-semibold text-brand-900">{r.name}</span>
                  {r.company && <span className="text-xs text-neutral-500">— {r.company}</span>}
                  <StatusBadge status={r.status} />
                </div>
                <p className="mt-1 truncate text-sm text-neutral-600">{r.product_description}</p>
                <p className="mt-1 text-xs text-neutral-400">{formatDate(r.created_at)}</p>
              </div>
              <span className="flex-shrink-0 rounded-md bg-neutralbg px-2.5 py-1 text-xs font-medium text-sage-600">
                {r.service_type}
              </span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

function DrawerShell({
  title,
  onClose,
  children,
  footer,
}: {
  title: string;
  onClose: () => void;
  children: React.ReactNode;
  footer?: React.ReactNode;
}) {
  return (
    <div className="fixed inset-0 z-[60] flex justify-end" role="dialog" aria-modal="true" aria-label={title}>
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />
      <div className="relative flex h-full w-full max-w-xl flex-col bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-neutral-200 px-6 py-4">
          <h2 className="text-lg font-bold text-brand-900">{title}</h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded-md p-2 text-neutral-500 transition-colors hover:bg-neutral-100 hover:text-neutral-800"
            aria-label="Close details"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto px-6 py-6">{children}</div>
        {footer && <div className="border-t border-neutral-200 px-6 py-4">{footer}</div>}
      </div>
    </div>
  );
}

function DetailRow({ icon: Icon, label, value }: { icon: typeof Mail; label: string; value: string }) {
  return (
    <div className="flex items-start gap-3">
      <Icon className="mt-0.5 h-4 w-4 flex-shrink-0 text-sage-500" />
      <div className="min-w-0">
        <p className="text-xs font-medium uppercase tracking-wider text-neutral-400">{label}</p>
        <p className="break-words text-sm text-neutral-800">{value || '—'}</p>
      </div>
    </div>
  );
}

function StatusControl({
  value,
  onChange,
  disabled,
}: {
  value: Status;
  onChange: (s: Status) => void;
  disabled?: boolean;
}) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value as Status)}
      disabled={disabled}
      className="input-field !w-auto !py-2 text-sm disabled:opacity-60"
      aria-label="Set status"
    >
      <option value="new">New</option>
      <option value="in_progress">In Progress</option>
      <option value="done">Done</option>
    </select>
  );
}

function useSubmissionActions(onChanged: () => void) {
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const save = useCallback(
    async (table: 'contact_inquiries' | 'quote_requests', id: string, patch: { status?: Status; notes?: string }) => {
      setSaving(true);
      const { error } = await supabase.from(table).update(patch).eq('id', id);
      setSaving(false);
      if (!error) onChanged();
      return !error;
    },
    [onChanged]
  );

  const remove = useCallback(
    async (table: 'contact_inquiries' | 'quote_requests', id: string) => {
      setDeleting(true);
      const { error } = await supabase.from(table).delete().eq('id', id);
      setDeleting(false);
      if (!error) onChanged();
      return !error;
    },
    [onChanged]
  );

  return { save, remove, saving, deleting };
}

function DeleteButton({
  onConfirm,
  deleting,
}: {
  onConfirm: () => void;
  deleting: boolean;
}) {
  const [confirming, setConfirming] = useState(false);
  if (!confirming) {
    return (
      <button
        type="button"
        onClick={() => setConfirming(true)}
        className="inline-flex items-center gap-2 rounded-md border border-red-200 px-4 py-2.5 text-sm font-medium text-red-700 transition-colors hover:bg-red-50"
      >
        <Trash2 className="h-4 w-4" />
        Delete
      </button>
    );
  }
  return (
    <span className="inline-flex items-center gap-2">
      <button
        type="button"
        onClick={onConfirm}
        disabled={deleting}
        className="rounded-md bg-red-600 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-red-700 disabled:opacity-60"
      >
        {deleting ? 'Deleting…' : 'Confirm delete'}
      </button>
      <button
        type="button"
        onClick={() => setConfirming(false)}
        className="rounded-md border border-neutral-300 px-4 py-2.5 text-sm font-medium text-neutral-700 hover:bg-neutral-50"
      >
        Cancel
      </button>
    </span>
  );
}

function InquiryDrawer({
  item,
  onClose,
  onChanged,
}: {
  item: Inquiry;
  onClose: () => void;
  onChanged: () => void;
}) {
  const { save, remove, saving, deleting } = useSubmissionActions(onChanged);
  const [status, setStatus] = useState<Status>(item.status);
  const [notes, setNotes] = useState(item.notes ?? '');
  const [saveError, setSaveError] = useState('');

  const handleSave = async () => {
    setSaveError('');
    const ok = await save('contact_inquiries', item.id, { status, notes });
    if (!ok) setSaveError('Could not save changes. Please try again.');
  };

  return (
    <DrawerShell
      title="Inquiry Details"
      onClose={onClose}
      footer={
        <div className="flex items-center justify-between gap-3">
          <DeleteButton
            deleting={deleting}
            onConfirm={async () => {
              const ok = await remove('contact_inquiries', item.id);
              if (ok) onClose();
            }}
          />
          <button
            type="button"
            onClick={handleSave}
            disabled={saving}
            className="btn-primary !px-5 !py-2.5 text-xs disabled:opacity-60"
          >
            {saving ? 'Saving…' : 'Save Changes'}
          </button>
        </div>
      }
    >
      {saveError && <StatusMessage tone="error" title="Save failed" text={saveError} />}
      <div className="space-y-4">
        <DetailRow icon={Tag} label="Inquiry Type" value={item.inquiry_type} />
        <DetailRow icon={Building2} label="Company" value={item.company ?? ''} />
        <DetailRow icon={Mail} label="Email" value={item.email} />
        <DetailRow icon={Phone} label="Phone" value={item.phone ?? ''} />
        <DetailRow icon={CalendarDays} label="Received" value={formatDate(item.created_at)} />
      </div>

      <div className="mt-6">
        <p className="text-xs font-medium uppercase tracking-wider text-neutral-400">Message</p>
        <p className="mt-2 whitespace-pre-wrap rounded-md bg-neutralbg p-4 text-sm leading-relaxed text-neutral-800">
          {item.message}
        </p>
      </div>

      <div className="mt-6 space-y-4">
        <div>
          <p className="form-label">Status</p>
          <StatusControl value={status} onChange={setStatus} disabled={saving} />
        </div>
        <div>
          <label htmlFor="inq-notes" className="form-label">
            Internal Notes
          </label>
          <textarea
            id="inq-notes"
            rows={4}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Follow-ups, actions, context for the team…"
            className="input-field resize-y"
          />
        </div>
      </div>
    </DrawerShell>
  );
}

function QuoteDrawer({
  item,
  onClose,
  onChanged,
}: {
  item: Quote;
  onClose: () => void;
  onChanged: () => void;
}) {
  const { save, remove, saving, deleting } = useSubmissionActions(onChanged);
  const [status, setStatus] = useState<Status>(item.status);
  const [notes, setNotes] = useState(item.notes ?? '');
  const [saveError, setSaveError] = useState('');

  const handleSave = async () => {
    setSaveError('');
    const ok = await save('quote_requests', item.id, { status, notes });
    if (!ok) setSaveError('Could not save changes. Please try again.');
  };

  return (
    <DrawerShell
      title="Quote Request Details"
      onClose={onClose}
      footer={
        <div className="flex items-center justify-between gap-3">
          <DeleteButton
            deleting={deleting}
            onConfirm={async () => {
              const ok = await remove('quote_requests', item.id);
              if (ok) onClose();
            }}
          />
          <button
            type="button"
            onClick={handleSave}
            disabled={saving}
            className="btn-primary !px-5 !py-2.5 text-xs disabled:opacity-60"
          >
            {saving ? 'Saving…' : 'Save Changes'}
          </button>
        </div>
      }
    >
      {saveError && <StatusMessage tone="error" title="Save failed" text={saveError} />}
      <div className="space-y-4">
        <DetailRow icon={Tag} label="Service Type" value={item.service_type} />
        <DetailRow icon={Building2} label="Company" value={item.company ?? ''} />
        <DetailRow icon={Mail} label="Email" value={item.email} />
        <DetailRow icon={Phone} label="Phone" value={item.phone ?? ''} />
        <DetailRow icon={MapPin} label="Destination" value={item.destination ?? ''} />
        <DetailRow icon={FileSpreadsheet} label="Quantity / Volume" value={item.quantity ?? ''} />
        <DetailRow icon={Tag} label="Trade Term" value={item.incoterm ?? 'Not specified'} />
        <DetailRow
          icon={CalendarDays}
          label="Target Date"
          value={item.target_date ? new Date(item.target_date).toLocaleDateString('en-GB') : ''}
        />
        <DetailRow icon={CalendarDays} label="Received" value={formatDate(item.created_at)} />
      </div>

      <div className="mt-6">
        <p className="text-xs font-medium uppercase tracking-wider text-neutral-400">
          Product / Material Description
        </p>
        <p className="mt-2 whitespace-pre-wrap rounded-md bg-neutralbg p-4 text-sm leading-relaxed text-neutral-800">
          {item.product_description}
        </p>
      </div>

      {item.message && (
        <div className="mt-4">
          <p className="text-xs font-medium uppercase tracking-wider text-neutral-400">
            Additional Notes from Client
          </p>
          <p className="mt-2 whitespace-pre-wrap rounded-md bg-neutralbg p-4 text-sm leading-relaxed text-neutral-800">
            {item.message}
          </p>
        </div>
      )}

      <div className="mt-6 space-y-4">
        <div>
          <p className="form-label">Status</p>
          <StatusControl value={status} onChange={setStatus} disabled={saving} />
        </div>
        <div>
          <label htmlFor="q-notes" className="form-label">
            Internal Notes
          </label>
          <textarea
            id="q-notes"
            rows={4}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Follow-ups, quoted prices, next actions…"
            className="input-field resize-y"
          />
        </div>
      </div>
    </DrawerShell>
  );
}

function TeamTab({ team, onChanged }: { team: TeamMember[]; onChanged: () => void }) {
  const [email, setEmail] = useState('');
  const [role, setRole] = useState<'staff' | 'admin'>('staff');
  const [inviteCode, setInviteCode] = useState('');
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setBusy(true);
    const { data, error: fnError } = await supabase.rpc('add_team_member', {
      p_email: email,
      p_role: role,
    });
    setBusy(false);
    if (fnError || !data) {
      setError(
        fnError?.message.includes('Already on the team')
          ? 'That person is already on the team.'
          : 'Could not add the team member. Please try again.'
      );
      return;
    }
    setInviteCode(data);
    setEmail('');
    onChanged();
  };

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <div className="lg:col-span-2">
        <div className="overflow-hidden rounded-lg bg-white shadow-sm ring-1 ring-black/5">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-neutral-200 bg-neutralbg text-xs uppercase tracking-wider text-neutral-500">
                <th className="px-6 py-3 font-semibold">Email</th>
                <th className="px-6 py-3 font-semibold">Role</th>
                <th className="px-6 py-3 font-semibold">Status</th>
                <th className="px-6 py-3 font-semibold">Added</th>
                <th className="px-6 py-3" />
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100">
              {team.map((m) => (
                <tr key={m.email}>
                  <td className="px-6 py-4 font-medium text-neutral-800">{m.email}</td>
                  <td className="px-6 py-4 capitalize text-neutral-600">{m.role}</td>
                  <td className="px-6 py-4">
                    {m.active ? (
                      <span className="inline-flex items-center rounded-full bg-brand-50 px-2.5 py-0.5 text-xs font-semibold text-brand-800 ring-1 ring-brand-200">
                        Active
                      </span>
                    ) : (
                      <span className="inline-flex items-center rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-semibold text-amber-800 ring-1 ring-amber-200">
                        Pending
                      </span>
                    )}
                  </td>
                  <td className="px-6 py-4 text-neutral-500">
                    {new Date(m.created_at).toLocaleDateString('en-GB')}
                  </td>
                  <td className="px-6 py-4 text-right">
                    {m.active && (
                      <RemoveSeatButton
                        onConfirm={async () => {
                          const { data: seatList } = await supabase.rpc('list_team');
                          const seat = (seatList ?? []).find(
                            (s: { email: string }) => s.email === m.email
                          );
                          return seat?.id ?? null;
                        }}
                        onChanged={onChanged}
                      />
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="rounded-lg bg-white p-6 shadow-sm ring-1 ring-black/5">
        <h3 className="text-base font-bold text-brand-900">Add Team Member</h3>
        <p className="mt-2 text-sm leading-relaxed text-neutral-600">
          Invite a colleague. Share the invite code with them privately — they enter it on the sign-in
          page to claim their seat.
        </p>
        {error && <StatusMessage tone="error" title="Error" text={error} />}
        <form onSubmit={handleAdd} className="mt-4 space-y-4">
          <div>
            <label htmlFor="team-email" className="form-label">
              Email
            </label>
            <input
              id="team-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="colleague@yourdomain.com"
              className="input-field"
            />
          </div>
          <div>
            <label htmlFor="team-role" className="form-label">
              Role
            </label>
            <select
              id="team-role"
              value={role}
              onChange={(e) => setRole(e.target.value as 'staff' | 'admin')}
              className="input-field"
            >
              <option value="staff">Staff</option>
              <option value="admin">Admin</option>
            </select>
          </div>
          <button type="submit" disabled={busy} className="btn-primary w-full disabled:opacity-60">
            {busy ? 'Adding…' : 'Add Member'}
            <UserPlus className="h-4 w-4" />
          </button>
        </form>

        {inviteCode && (
          <div className="mt-5 rounded-md border border-brand-200 bg-brand-50 p-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-brand-800">
              Invite code — share privately
            </p>
            <div className="mt-2 flex items-center gap-2">
              <code className="flex-1 break-all rounded bg-white px-3 py-2 text-xs text-neutral-800 ring-1 ring-black/5">
                {inviteCode}
              </code>
              <button
                type="button"
                onClick={() => {
                  navigator.clipboard.writeText(inviteCode);
                  setCopied(true);
                  setTimeout(() => setCopied(false), 1500);
                }}
                className="inline-flex items-center gap-1.5 rounded-md border border-brand-300 px-3 py-2 text-xs font-medium text-brand-800 transition-colors hover:bg-white"
              >
                {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                {copied ? 'Copied' : 'Copy'}
              </button>
            </div>
            <p className="mt-2 text-xs text-neutral-600">
              This code works once. It is valid until the seat is claimed.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

function RemoveSeatButton({
  onConfirm,
  onChanged,
}: {
  onConfirm: () => Promise<string | null>;
  onChanged: () => void;
}) {
  const [confirming, setConfirming] = useState(false);
  const [busy, setBusy] = useState(false);

  if (!confirming) {
    return (
      <button
        type="button"
        onClick={() => setConfirming(true)}
        className="text-xs font-medium text-red-600 transition-colors hover:text-red-800"
      >
        Remove
      </button>
    );
  }

  return (
    <span className="inline-flex items-center gap-2">
      <button
        type="button"
        disabled={busy}
        onClick={async () => {
          setBusy(true);
          const seatId = await onConfirm();
          if (seatId) await supabase.rpc('remove_team_member', { p_seat_id: seatId });
          setBusy(false);
          setConfirming(false);
          onChanged();
        }}
        className="text-xs font-medium text-red-600 hover:text-red-800 disabled:opacity-60"
      >
        {busy ? 'Removing…' : 'Confirm'}
      </button>
      <button
        type="button"
        onClick={() => setConfirming(false)}
        className="text-xs font-medium text-neutral-500 hover:text-neutral-800"
      >
        Cancel
      </button>
    </span>
  );
}
