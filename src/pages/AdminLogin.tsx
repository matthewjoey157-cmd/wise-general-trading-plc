import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, LogIn, ShieldCheck, UserPlus, KeyRound } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/lib/auth';
import { StatusMessage } from '@/components/ContactBlocks';

type Mode = 'loading' | 'setup' | 'signin' | 'claim';

export default function AdminLogin() {
  const { session, isAdmin, loading: authLoading } = useAuth();
  const navigate = useNavigate();

  const [mode, setMode] = useState<Mode>('loading');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [inviteCode, setInviteCode] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  useEffect(() => {
    if (authLoading) return;
    if (session && isAdmin) {
      navigate('/admin', { replace: true });
      return;
    }
    if (session && !isAdmin) {
      setMode('signin');
      setNotice(
        'This account is not authorized for the dashboard. Sign in with a team account, or use an invite code if you were invited.'
      );
      return;
    }
    (async () => {
      const { data, error: rpcError } = await supabase.rpc('admin_setup_required');
      if (rpcError) {
        setMode('signin');
        return;
      }
      setMode(data === true ? 'setup' : 'signin');
    })();
  }, [authLoading, session, isAdmin, navigate]);

  const resetFeedback = () => {
    setError('');
    setNotice('');
  };

  const handleSetup = async (e: FormEvent) => {
    e.preventDefault();
    resetFeedback();
    setBusy(true);
    try {
      const { error: signUpError } = await supabase.auth.signUp({ email, password });
      if (signUpError) {
        setError(
          signUpError.message.includes('already registered')
            ? 'An account with this email already exists. Try signing in instead.'
            : 'Could not create the account. Please check your details and try again.'
        );
        return;
      }
      const { error: bootError } = await supabase.rpc('bootstrap_first_admin');
      if (bootError) {
        setError('Could not complete setup. Please try again.');
        return;
      }
      navigate('/admin', { replace: true });
    } finally {
      setBusy(false);
    }
  };

  const handleSignIn = async (e: FormEvent) => {
    e.preventDefault();
    resetFeedback();
    setBusy(true);
    try {
      const { error: signInError } = await supabase.auth.signInWithPassword({ email, password });
      if (signInError) {
        setError('Sign in failed. Check your email and password.');
        return;
      }
      const { data: ok } = await supabase.rpc('is_admin');
      if (ok !== true) {
        await supabase.auth.signOut();
        setError('This account is not authorized for the dashboard.');
        return;
      }
      navigate('/admin', { replace: true });
    } finally {
      setBusy(false);
    }
  };

  const handleClaim = async (e: FormEvent) => {
    e.preventDefault();
    resetFeedback();
    setBusy(true);
    try {
      const { error: signInError } = await supabase.auth.signInWithPassword({ email, password });
      if (signInError) {
        setError('Sign in failed. Check your email and password.');
        return;
      }
      let code: string | null = null;
      try {
        code = parseInviteCode(inviteCode);
      } catch {
        setError('The invite code should look like: 4-6-2-4 groups of letters/numbers (a link or the code itself).');
        return;
      }
      const { error: claimError } = await supabase.rpc('claim_team_seat', { p_code: code });
      if (claimError) {
        setError('That invite code is invalid or has already been used.');
        return;
      }
      navigate('/admin', { replace: true });
    } finally {
      setBusy(false);
    }
  };

  const inputCls = 'input-field';
  const heading =
    mode === 'setup'
      ? 'First-Time Setup'
      : mode === 'claim'
        ? 'Join the Team'
        : 'Team Sign In';

  return (
    <section className="flex min-h-[80vh] items-center justify-center bg-neutralbg px-4 pb-16 pt-32 sm:px-6 lg:px-8">
      <div className="w-full max-w-md">
        <div className="rounded-lg bg-white p-8 shadow-md">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-md bg-brand-800">
              <ShieldCheck className="h-5 w-5 text-white" />
            </span>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sage-500">
                Admin Dashboard
              </p>
              <h1 className="text-xl font-bold text-brand-900">{heading}</h1>
            </div>
          </div>

          {mode !== 'loading' && notice && (
            <StatusMessage tone="success" title="Notice" text={notice} />
          )}
          {mode !== 'loading' && error && <StatusMessage tone="error" title="Error" text={error} />}

          {mode === 'loading' && (
            <p className="mt-6 text-sm text-neutral-500">Checking setup status…</p>
          )}

          {mode === 'setup' && (
            <form onSubmit={handleSetup} className="mt-6 space-y-5">
              <p className="text-sm leading-relaxed text-neutral-600">
                No team exists yet. Create the first admin account — this becomes the owner of the
                dashboard. Use a strong, unique password.
              </p>
              <div>
                <label htmlFor="adm-email" className="form-label">
                  Email
                </label>
                <input
                  id="adm-email"
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={inputCls}
                  placeholder="you@yourdomain.com"
                />
              </div>
              <div>
                <label htmlFor="adm-pass" className="form-label">
                  Password
                </label>
                <input
                  id="adm-pass"
                  type="password"
                  required
                  minLength={8}
                  autoComplete="new-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className={inputCls}
                  placeholder="At least 8 characters"
                />
              </div>
              <button type="submit" disabled={busy} className="btn-primary w-full disabled:opacity-60">
                Create Admin Account
                <UserPlus className="h-4 w-4" />
              </button>
            </form>
          )}

          {mode === 'signin' && (
            <>
              <form onSubmit={handleSignIn} className="mt-6 space-y-5">
                <div>
                  <label htmlFor="adm-email" className="form-label">
                    Email
                  </label>
                  <input
                    id="adm-email"
                    type="email"
                    required
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className={inputCls}
                    placeholder="you@yourdomain.com"
                  />
                </div>
                <div>
                  <label htmlFor="adm-pass" className="form-label">
                    Password
                  </label>
                  <input
                    id="adm-pass"
                    type="password"
                    required
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className={inputCls}
                    placeholder="Your password"
                  />
                </div>
                <button type="submit" disabled={busy} className="btn-primary w-full disabled:opacity-60">
                  Sign In
                  <LogIn className="h-4 w-4" />
                </button>
              </form>
              <button
                type="button"
                onClick={() => {
                  resetFeedback();
                  setMode('claim');
                }}
                className="mt-5 flex w-full items-center justify-center gap-2 text-sm font-medium text-brand-800 transition-colors hover:text-brand-600"
              >
                <KeyRound className="h-4 w-4" />
                I have an invite code
              </button>
            </>
          )}

          {mode === 'claim' && (
            <>
              <form onSubmit={handleClaim} className="mt-6 space-y-5">
                <p className="text-sm leading-relaxed text-neutral-600">
                  Enter the email and password you want to use, plus the invite code an admin shared
                  with you. This binds your new account to the team seat.
                </p>
                <div>
                  <label htmlFor="clm-email" className="form-label">
                    Email
                  </label>
                  <input
                    id="clm-email"
                    type="email"
                    required
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className={inputCls}
                    placeholder="The email your admin invited"
                  />
                </div>
                <div>
                  <label htmlFor="clm-pass" className="form-label">
                    Password
                  </label>
                  <input
                    id="clm-pass"
                    type="password"
                    required
                    minLength={8}
                    autoComplete="new-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className={inputCls}
                    placeholder="Create a password (8+ characters)"
                  />
                </div>
                <div>
                  <label htmlFor="clm-code" className="form-label">
                    Invite Code
                  </label>
                  <input
                    id="clm-code"
                    type="text"
                    required
                    value={inviteCode}
                    onChange={(e) => setInviteCode(e.target.value)}
                    className={inputCls}
                    placeholder="Paste the invite code or link"
                  />
                </div>
                <button type="submit" disabled={busy} className="btn-primary w-full disabled:opacity-60">
                  Claim Seat &amp; Sign In
                  <KeyRound className="h-4 w-4" />
                </button>
              </form>
              <button
                type="button"
                onClick={() => {
                  resetFeedback();
                  setMode('signin');
                }}
                className="mt-5 w-full text-center text-sm font-medium text-brand-800 transition-colors hover:text-brand-600"
              >
                Back to sign in
              </button>
            </>
          )}
        </div>

        <Link
          to="/"
          className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-neutral-600 transition-colors hover:text-brand-800"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to website
        </Link>
      </div>
    </section>
  );
}

function parseInviteCode(raw: string): string {
  const trimmed = raw.trim();
  const match = trimmed.match(/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/i);
  if (!match) throw new Error('not a uuid');
  return match[0];
}
