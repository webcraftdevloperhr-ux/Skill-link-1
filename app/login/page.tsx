"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight, CheckCircle2, Eye, EyeOff, LockKeyhole, Mail, ShieldCheck, ShoppingBag } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

type Mode = "signin" | "signup" | "reset";
type Feedback = { type: "success" | "error"; text: string } | null;

function safeNextPath() {
  const requested = new URLSearchParams(window.location.search).get("next") || "/account";
  return requested.startsWith("/") && !requested.startsWith("//") && !requested.includes(String.fromCharCode(92)) ? requested : "/account";
}

export default function LoginPage() {
  const [mode, setMode] = useState<Mode>("signin");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [busy, setBusy] = useState(false);
  const [feedback, setFeedback] = useState<Feedback>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("error") === "auth_callback") {
      setFeedback({ type: "error", text: "The email link could not be verified. Please try again or request a new link." });
    } else if (params.get("updated") === "1") {
      setFeedback({ type: "success", text: "Your password has been updated. Sign in with your new password." });
    }
  }, []);

  function changeMode(nextMode: Mode) {
    setMode(nextMode);
    setFeedback(null);
    setPassword("");
    setConfirmPassword("");
  }

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setFeedback(null);

    try {
      const supabase = createClient();
      const nextPath = safeNextPath();
      const callbackUrl = (path: string) =>
        `${window.location.origin}/auth/callback?next=${encodeURIComponent(path)}`;

      if (mode === "reset") {
        const { error } = await supabase.auth.resetPasswordForEmail(email, {
          redirectTo: callbackUrl("/account/reset-password")
        });
        if (error) throw error;
        setFeedback({
          type: "success",
          text: "If an account uses this email, a password reset link will be sent. Check your inbox."
        });
      } else if (mode === "signup") {
        if (password.length < 8) throw new Error("Use a password with at least 8 characters.");
        if (password !== confirmPassword) throw new Error("Your passwords do not match.");

        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: { display_name: name.trim() },
            emailRedirectTo: callbackUrl(nextPath)
          }
        });
        if (error) throw error;

        if (data.session) {
          window.location.assign(nextPath);
          return;
        }

        setFeedback({
          type: "success",
          text: "Your account has been created. Open the confirmation email to verify your address, then sign in."
        });
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        window.location.assign(nextPath);
        return;
      }
    } catch (error) {
      setFeedback({
        type: "error",
        text: error instanceof Error ? error.message : "Something went wrong. Please try again."
      });
    } finally {
      setBusy(false);
    }
  }

  const title = mode === "signin" ? "Welcome back" : mode === "signup" ? "Create your account" : "Reset your password";
  const description = mode === "signin"
    ? "Sign in to continue to your purchases and creator workspace."
    : mode === "signup"
      ? "One account gives you access to products, downloads and seller tools."
      : "Enter your email and we’ll send you a secure reset link.";

  return (
    <main className="sm-auth-page min-h-screen bg-[#f5f8ff] text-[#172b4d]">
      <header className="sm-auth-header">
        <div className="sm-auth-header-inner">
          <Link href="/" aria-label="SiteMarket home">
            <Image src="/sitemarket-logo.svg" alt="SiteMarket — Digital Product Hub" width={205} height={44} priority className="sm-auth-logo" />
          </Link>
          <Link href="/" className="sm-auth-back"><ArrowLeft size={16} /> Back to marketplace</Link>
        </div>
      </header>

      <div className="sm-auth-main">
        <section className="sm-auth-story">
          <div className="sm-auth-story-top">
            <span className="sm-auth-mark"><ShoppingBag size={19} /></span>
            <span>THE DIGITAL PRODUCT HUB</span>
          </div>
          <div>
            <p className="sm-auth-eyebrow">YOUR IDEAS START HERE</p>
            <h1>Find your next<br /><span>great idea.</span></h1>
            <p className="sm-auth-story-copy">Discover useful digital products, keep your purchases together and grow your work from one simple account.</p>
          </div>
          <div className="sm-auth-trust">
            <span><ShieldCheck size={17} /> Secure account access</span>
            <span><CheckCircle2 size={17} /> Your purchases in one place</span>
          </div>
          <div className="sm-auth-decoration sm-auth-decoration-one" />
          <div className="sm-auth-decoration sm-auth-decoration-two" />
        </section>

        <section className="sm-auth-form-wrap">
          <div className="sm-auth-card">
            <div className="sm-auth-mobile-logo">
              <Image src="/sitemarket-logo.svg" alt="SiteMarket" width={190} height={42} priority className="sm-auth-logo" />
            </div>
            <p className="sm-auth-kicker">{mode === "signin" ? "YOUR SITEmARKET ACCOUNT" : mode === "signup" ? "JOIN SITEmARKET" : "ACCOUNT SUPPORT"}</p>
            <h2>{title}</h2>
            <p className="sm-auth-description">{description}</p>

            {mode !== "reset" && (
              <div className="sm-auth-tabs" role="tablist" aria-label="Account access">
                <button type="button" role="tab" aria-selected={mode === "signin"} className={mode === "signin" ? "active" : ""} onClick={() => changeMode("signin")}>Sign in</button>
                <button type="button" role="tab" aria-selected={mode === "signup"} className={mode === "signup" ? "active" : ""} onClick={() => changeMode("signup")}>Create account</button>
              </div>
            )}

            <form onSubmit={submit} className="sm-auth-fields">
              {mode === "signup" && (
                <label>
                  Full name
                  <span className="sm-auth-input"><input autoComplete="name" required value={name} onChange={event => setName(event.target.value)} placeholder="Enter your full name" /></span>
                </label>
              )}
              <label>
                Email address
                <span className="sm-auth-input"><Mail size={17} /><input autoComplete="email" required type="email" value={email} onChange={event => setEmail(event.target.value)} placeholder="you@example.com" /></span>
              </label>
              {mode !== "reset" && (
                <label>
                  Password
                  <span className="sm-auth-input"><LockKeyhole size={17} /><input autoComplete={mode === "signup" ? "new-password" : "current-password"} required minLength={8} type={showPassword ? "text" : "password"} value={password} onChange={event => setPassword(event.target.value)} placeholder="At least 8 characters" /><button className="sm-auth-eye" type="button" aria-label={showPassword ? "Hide password" : "Show password"} onClick={() => setShowPassword(value => !value)}>{showPassword ? <EyeOff size={17} /> : <Eye size={17} />}</button></span>
                </label>
              )}
              {mode === "signup" && (
                <label>
                  Confirm password
                  <span className="sm-auth-input"><LockKeyhole size={17} /><input autoComplete="new-password" required minLength={8} type={showPassword ? "text" : "password"} value={confirmPassword} onChange={event => setConfirmPassword(event.target.value)} placeholder="Enter your password again" /></span>
                </label>
              )}

              {mode === "signin" && (
                <div className="sm-auth-forgot-row"><span>Welcome to SiteMarket</span><button type="button" onClick={() => changeMode("reset")}>Forgot password?</button></div>
              )}

              <button className="sm-auth-submit" type="submit" disabled={busy}>
                {busy ? "Please wait…" : mode === "signin" ? "Sign in" : mode === "signup" ? "Create account" : "Send reset link"}
                {!busy && <ArrowRight size={18} />}
              </button>
            </form>

            {feedback && <p role={feedback.type === "error" ? "alert" : "status"} className={`sm-auth-feedback ${feedback.type}`}>{feedback.text}</p>}

            {mode === "reset" && <button type="button" className="sm-auth-back-login" onClick={() => changeMode("signin")}><ArrowLeft size={16} /> Back to sign in</button>}

            <p className="sm-auth-legal">By continuing, you agree to our <Link href="/legal/terms">Terms</Link> and <Link href="/legal/privacy">Privacy Policy</Link>.</p>
          </div>
        </section>
      </div>
      <footer className="sm-auth-footer">© {new Date().getFullYear()} SiteMarket. All rights reserved.</footer>
    </main>
  );
}
