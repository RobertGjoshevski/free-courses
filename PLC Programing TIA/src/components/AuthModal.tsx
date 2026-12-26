import React, { useState } from 'react';
import { User } from '@supabase/supabase-js';
import { Cloud, CheckCircle2, X, LogOut, RefreshCw, AlertCircle } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { SyncStatus } from '../lib/progressSync';

interface AuthModalProps {
  open: boolean;
  onClose: () => void;
  user: User | null;
  syncStatus: SyncStatus;
  onForceSync: () => Promise<void>;
  lang: 'en' | 'mk';
}

export function AuthModal({ open, onClose, user, syncStatus, onForceSync, lang }: AuthModalProps) {
  const mk = lang === 'mk';
  const [mode, setMode] = useState<'signin' | 'signup'>('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ text: string; ok: boolean } | null>(null);

  if (!open) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || password.length < 6) {
      setMsg({
        text: mk
          ? 'Внесете валидна е-пошта и лозинка од најмалку 6 карактери.'
          : 'Please enter a valid email and a password of at least 6 characters.',
        ok: false,
      });
      return;
    }

    setBusy(true);
    setMsg(null);
    try {
      if (mode === 'signup') {
        const { data, error } = await supabase.auth.signUp({
          email: email.trim(),
          password,
          options: {
            emailRedirectTo: `${window.location.origin}${window.location.pathname}`,
          },
        });
        if (error) throw error;
        if (!data.session) {
          setMsg({
            text: mk
              ? 'Сметката е креирана! Проверете ја е-поштата за потврда, па најавете се.'
              : 'Account created! Please check your email to confirm your address, then sign in.',
            ok: true,
          });
        } else {
          setPassword('');
          onClose();
        }
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
        if (error) throw error;
        setPassword('');
        onClose();
      }
    } catch (err) {
      setMsg({
        text: err instanceof Error ? err.message : mk ? 'Грешка при најава.' : 'Authentication failed.',
        ok: false,
      });
    } finally {
      setBusy(false);
    }
  };

  const handleSignOut = async () => {
    setBusy(true);
    await supabase.auth.signOut();
    setBusy(false);
    onClose();
  };

  const handleSync = async () => {
    setBusy(true);
    setMsg(null);
    await onForceSync();
    setBusy(false);
    setMsg({
      text: mk ? 'Напредокот е синхронизиран со облак.' : 'Progress synced with cloud.',
      ok: true,
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-md rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl p-6">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
          aria-label="Close"
        >
          <X className="w-5 h-5" />
        </button>

        {!user ? (
          <>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-cyan-100 dark:bg-cyan-900/40 text-cyan-700 dark:text-cyan-300 text-[11px] font-bold uppercase tracking-wide mb-3">
              <Cloud className="w-3.5 h-3.5" />
              {mk ? 'Синхронизација во облак' : 'Cloud Progress Sync'}
            </div>
            <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
              {mode === 'signin'
                ? mk
                  ? 'Најавете се за синхронизација'
                  : 'Sign In to Sync Progress'
                : mk
                ? 'Креирајте бесплатна сметка'
                : 'Create a Free Account'}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1">
              {mk
                ? 'Опционално — локалниот напредок автоматски се спојува по најава.'
                : 'Optional — your existing browser progress merges automatically when you sign in.'}
            </p>

            <div className="grid grid-cols-2 gap-1 p-1 rounded-xl bg-slate-100 dark:bg-slate-800 mt-4 mb-4">
              <button
                type="button"
                onClick={() => {
                  setMode('signin');
                  setMsg(null);
                }}
                className={`py-2 rounded-lg text-xs font-bold transition cursor-pointer ${
                  mode === 'signin'
                    ? 'bg-cyan-600 text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                {mk ? 'Најава' : 'Sign In'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setMode('signup');
                  setMsg(null);
                }}
                className={`py-2 rounded-lg text-xs font-bold transition cursor-pointer ${
                  mode === 'signup'
                    ? 'bg-cyan-600 text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                {mk ? 'Нова сметка' : 'Create Account'}
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  {mk ? 'Е-пошта' : 'Email'}
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  autoComplete="email"
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm focus:outline-none focus:border-cyan-500"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  {mk ? 'Лозинка' : 'Password'}
                </label>
                <input
                  type="password"
                  required
                  minLength={6}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••"
                  autoComplete={mode === 'signup' ? 'new-password' : 'current-password'}
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm focus:outline-none focus:border-cyan-500"
                />
              </div>

              {msg && (
                <div
                  className={`flex items-start gap-2 p-2.5 rounded-xl text-xs font-medium ${
                    msg.ok
                      ? 'bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800'
                      : 'bg-rose-50 dark:bg-rose-950/50 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-800'
                  }`}
                >
                  {msg.ok ? (
                    <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                  ) : (
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  )}
                  <span>{msg.text}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={busy}
                className="w-full py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-700 disabled:opacity-60 text-white font-bold text-sm transition cursor-pointer"
              >
                {busy
                  ? mk
                    ? 'Ве молиме почекајте...'
                    : 'Please wait...'
                  : mode === 'signin'
                  ? mk
                    ? 'Најави се'
                    : 'Sign In'
                  : mk
                  ? 'Креирај сметка'
                  : 'Create Account'}
              </button>
            </form>
          </>
        ) : (
          <div className="space-y-4">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300 text-[11px] font-bold uppercase tracking-wide">
              <CheckCircle2 className="w-3.5 h-3.5" />
              {syncStatus === 'syncing'
                ? mk
                  ? 'Се синхронизира...'
                  : 'Syncing...'
                : syncStatus === 'error'
                ? mk
                  ? 'Грешка при синхронизација'
                  : 'Sync issue'
                : mk
                ? 'Синхронизирано во облак'
                : 'Cloud Sync Active'}
            </div>
            <div>
              <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
                {mk ? 'Вашата сметка' : 'Your Account'}
              </h2>
              <p className="text-sm font-semibold text-slate-700 dark:text-slate-200 mt-1 break-all">
                {user.email}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                {mk
                  ? 'Секоја промена на лекции, квизови, белешки и испит автоматски се зачувува во Supabase.'
                  : 'Every lesson completion, quiz, note, and exam score is saved automatically to Supabase.'}
              </p>
            </div>

            {msg && (
              <div
                className={`p-2.5 rounded-xl text-xs font-medium ${
                  msg.ok
                    ? 'bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800'
                    : 'bg-rose-50 dark:bg-rose-950/50 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-800'
                }`}
              >
                {msg.text}
              </div>
            )}

            <div className="space-y-2 pt-1">
              <button
                type="button"
                onClick={handleSync}
                disabled={busy}
                className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 font-bold text-sm transition cursor-pointer"
              >
                <RefreshCw className={`w-4 h-4 ${busy ? 'animate-spin' : ''}`} />
                {mk ? 'Синхронизирај сега' : 'Sync Now'}
              </button>
              <button
                type="button"
                onClick={handleSignOut}
                disabled={busy}
                className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-xl bg-rose-50 dark:bg-rose-950/40 hover:bg-rose-100 dark:hover:bg-rose-950/70 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-800/60 font-bold text-sm transition cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
                {mk ? 'Одјави се' : 'Sign Out'}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
