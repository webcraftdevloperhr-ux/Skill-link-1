"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight, CheckCircle2, Eye, EyeOff, LockKeyhole } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

export default function ResetPasswordPage() {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [ready, setReady] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    createClient().auth.getSession().then(({ data, error: sessionError }) => {
      if (!active) return;
      if (sessionError || !data.session) setError("This reset link is invalid or has expired. Request a new password reset email.");
      setReady(true);
    }).catch(() => {
      if (active) {
        setError("We could not verify this reset link. Please request a new one.");
        setReady(true);
      }
    });
    return () => { active = false; };
  }, []);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setMessage("");
    setError("");
    try {
      if (password.length < 8) throw new Error("Use a password with at least 8 characters.");
      if (password !== confirmPassword) throw new Error("Your passwords do not match.");
      const { error: updateError } = await createClient().auth.updateUser({ password });
      if (updateError) throw updateError;
      setMessage("Your password has been updated. You can continue to your account.");
      window.setTimeout(() => { window.location.assign("/account"); }, 900);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Unable to update your password.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="sm-auth-page min-h-screen bg-[#f5f8ff] text-[#172b4d]">
      <header className="sm-auth-header"><div className="sm-auth-header-inner">
        <Link href="/" aria-label="SiteMarket home"><Image src="/sitemarket-logo.svg" alt="SiteMarket" width={205} height={44} priority className="sm-auth-logo" /></Link>
        <Link href="/login" className="sm-auth-back"><ArrowLeft size={16} /> Sign in</Link>
      </div></header>
      <div className="sm-reset-wrap">
        <section className="sm-auth-card sm-reset-card">
          <div className="sm-reset-icon"><LockKeyhole size={25} /></div>
          <p className="sm-auth-kicker">ACCOUNT SECURITY</p>
          <h1>Choose a new password</h1>
          <p className="sm-auth-description">Create a new password for your SiteMarket account.</p>
          {!ready ? <p className="sm-reset-status">Checking your secure reset link…</p> : error ? <p role="alert" className="sm-auth-feedback error">{error}</p> : (
            <form onSubmit={submit} className="sm-auth-fields">
              <label>New password<span className="sm-auth-input"><LockKeyhole size={17} /><input required minLength={8} autoComplete="new-password" type={showPassword ? "text" : "password"} value={password} onChange={event => setPassword(event.target.value)} placeholder="At least 8 characters" /><button type="button" className="sm-auth-eye" aria-label={showPassword ? "Hide password" : "Show password"} onClick={() => setShowPassword(value => !value)}>{showPassword ? <EyeOff size={17} /> : <Eye size={17} />}</button></span></label>
              <label>Confirm new password<span className="sm-auth-input"><LockKeyhole size={17} /><input required minLength={8} autoComplete="new-password" type={showPassword ? "text" : "password"} value={confirmPassword} onChange={event => setConfirmPassword(event.target.value)} placeholder="Enter the new password again" /></span></label>
              <button className="sm-auth-submit" disabled={busy} type="submit">{busy ? "Updating…" : "Update password"} {!busy && <ArrowRight size={18} />}</button>
            </form>
          )}
          {message && <p role="status" className="sm-auth-feedback success"><CheckCircle2 size={17} /> {message}</p>}
          {error && <Link href="/login" className="sm-reset-request">Return to sign in</Link>}
          <p className="sm-auth-legal">Having trouble? <Link href="/login">Return to sign in</Link>.</p>
        </section>
      </div>
      <footer className="sm-auth-footer">© {new Date().getFullYear()} SiteMarket. All rights reserved.</footer>
    </main>
  );
}
