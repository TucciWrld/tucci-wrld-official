import { useState } from 'react';
import { Link } from 'react-router-dom';
import { UserRound, Mail, LockKeyhole, LogOut, ShieldCheck, Disc3, Newspaper, Clapperboard, ArrowRight, CheckCircle2, AlertTriangle, Sparkles } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { PageHeader } from '../components/PageHeader';
import { Vinyl3D } from '../components/Scene3D';
import { useReveal } from '../hooks/useReveal';

type Mode = 'signin' | 'signup';

export default function Account() {
  useReveal();
  const { session, loading, signIn, signUp, signOut } = useAuth();
  const [mode, setMode] = useState<Mode>('signin');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setNotice(null);
    try {
      if (mode === 'signin') {
        await signIn(email, password);
        setNotice('Signed in. Welcome back to the NFR Troup.');
      } else {
        const res = await signUp(email, password, name);
        setNotice(res.needsConfirm
          ? 'Account created. Check your e-mail to confirm it, then sign in.'
          : 'Account created. You are signed in.');
      }
      setPassword('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Try again.');
    }
  };

  if (session) {
    const initial = (session.name || session.email || 'N').trim().charAt(0).toUpperCase();
    return (
      <div className="pt-28 pb-24">
        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <PageHeader eyebrow="NFR Online • Account" title="Your" accent="Account" sub="You are signed in to NFR Online. Your session is stored on this device only." />

          <div className="mt-10 grid lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7">
              <div className="glass glass-strong liquid-border rounded-3xl p-6 sm:p-8">
                <div className="flex items-center gap-4">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 font-display text-2xl font-800 text-black">
                    {initial}
                  </div>
                  <div className="min-w-0">
                    <p className="font-display text-2xl font-800 text-white truncate">{session.name || 'NFR Listener'}</p>
                    <p className="text-sm text-white/50 truncate inline-flex items-center gap-2"><Mail size={13} /> {session.email}</p>
                  </div>
                </div>

                <div className="mt-6 grid sm:grid-cols-3 gap-3">
                  {[
                    { icon: <Disc3 size={16} />, label: 'Music', to: '/online/music' },
                    { icon: <Newspaper size={16} />, label: 'News', to: '/online/news' },
                    { icon: <Clapperboard size={16} />, label: 'Shorts', to: '/online/shorts' },
                  ].map((l) => (
                    <Link key={l.to} to={l.to} className="glass rounded-2xl px-4 py-4 flex items-center gap-2 text-sm font-semibold text-white/85 hover:text-amber-200 hover:border-amber-400/30 transition-colors">
                      <span className="text-amber-300">{l.icon}</span> {l.label} <ArrowRight size={14} className="ml-auto text-white/30" />
                    </Link>
                  ))}
                </div>

                <div className="mt-6 rounded-2xl border border-emerald-400/25 bg-emerald-400/8 p-4 flex items-start gap-3">
                  <ShieldCheck size={18} className="text-emerald-300 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-sm font-semibold text-emerald-200">Secure session</p>
                    <p className="text-xs text-white/55 mt-1">Signed in with Supabase auth using the publishable key. Your password never touches this site.</p>
                  </div>
                </div>

                <button onClick={signOut} className="glass-btn mt-6">
                  <LogOut size={15} /> Sign out
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 relative hidden lg:flex items-center justify-center">
              <Vinyl3D size={260} className="animate-float-slow" />
            </div>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="pt-28 pb-24">
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <PageHeader
          eyebrow="NFR Online • Access"
          title="Join the"
          accent="NFR Troup"
          sub="Create a listener account or sign in. Same Supabase auth as the NFR Player app — no password is ever stored on this website."
        />

        <div className="mt-10 grid lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-6">
            <div className="glass glass-strong liquid-border rounded-3xl p-6 sm:p-8">
              <div className="inline-flex rounded-full glass p-1 mb-6">
                {(['signin', 'signup'] as const).map((m) => (
                  <button
                    key={m}
                    onClick={() => { setMode(m); setError(null); setNotice(null); }}
                    className={`rounded-full px-5 py-2 text-[11px] font-bold uppercase tracking-[0.14em] transition-all ${mode === m ? 'bg-amber-400 text-black' : 'text-white/60 hover:text-white'}`}
                  >
                    {m === 'signin' ? 'Sign in' : 'Sign up'}
                  </button>
                ))}
              </div>

              <h2 className="font-display text-2xl font-800 text-white">
                {mode === 'signin' ? 'Welcome back' : 'Create your account'}
              </h2>
              <p className="text-sm text-white/50 mt-1">
                {mode === 'signin' ? 'Use the e-mail and password of your NFR Player account.' : 'A name, an e-mail and a password — that is all.'}
              </p>

              <form onSubmit={submit} className="mt-6 space-y-4">
                {mode === 'signup' && (
                  <label className="block">
                    <span className="mb-1.5 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-white/55"><UserRound size={13} className="text-amber-300" /> Name</span>
                    <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" className="glass-input" autoComplete="name" />
                  </label>
                )}
                <label className="block">
                  <span className="mb-1.5 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-white/55"><Mail size={13} className="text-amber-300" /> E-mail</span>
                  <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" className="glass-input" autoComplete="email" />
                </label>
                <label className="block">
                  <span className="mb-1.5 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-white/55"><LockKeyhole size={13} className="text-amber-300" /> Password</span>
                  <input type="password" required minLength={6} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="At least 6 characters" className="glass-input" autoComplete={mode === 'signin' ? 'current-password' : 'new-password'} />
                </label>

                {error && (
                  <p className="flex items-start gap-2 rounded-xl border border-amber-400/30 bg-amber-400/10 px-3 py-2.5 text-xs text-amber-200"><AlertTriangle size={14} className="mt-0.5 flex-shrink-0" /> {error}</p>
                )}
                {notice && (
                  <p className="flex items-start gap-2 rounded-xl border border-emerald-400/30 bg-emerald-400/10 px-3 py-2.5 text-xs text-emerald-200"><CheckCircle2 size={14} className="mt-0.5 flex-shrink-0" /> {notice}</p>
                )}

                <button type="submit" disabled={loading} className="glass-btn glass-btn-amber w-full disabled:opacity-60">
                  {loading ? 'Working…' : mode === 'signin' ? 'Sign in' : 'Create account'}
                </button>
              </form>

              <p className="mt-4 text-[11px] text-white/35">
                By continuing you agree to keep it respectful. NFR Troup © • Tucci Wrld© 2027.
              </p>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="glass rounded-3xl p-6 sm:p-8">
              <p className="font-mono-tech text-[10px] tracking-[0.3em] text-amber-300/85 uppercase inline-flex items-center gap-2"><Sparkles size={13} /> What you unlock</p>
              <ul className="mt-5 space-y-4">
                {[
                  { t: 'The online catalogue', d: 'All tracks from online_music, streamable in the web player.' },
                  { t: 'NFR Wire', d: 'Stories, releases and artist spotlights as they are published.' },
                  { t: 'Shorts & clips', d: 'Vertical videos from the NFR Player feed, in a full-screen player.' },
                  { t: 'One identity', d: 'The same account works in NFR Player and on this site.' },
                ].map((f) => (
                  <li key={f.t} className="flex gap-3">
                    <CheckCircle2 size={17} className="mt-0.5 flex-shrink-0 text-emerald-300" />
                    <div>
                      <p className="text-sm font-semibold text-white/90">{f.t}</p>
                      <p className="text-xs text-white/50 mt-0.5 leading-relaxed">{f.d}</p>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="mt-8 rounded-2xl border border-white/10 bg-black/25 p-4">
                <p className="text-xs text-white/45 leading-relaxed">
                  Accounts are handled by Supabase. This site only uses the publishable key, so it can read public feeds and sign you in — never administer the database.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
