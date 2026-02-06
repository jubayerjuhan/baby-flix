"use client";

import Link from "next/link";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/components/AuthProvider";

export const LoginPanel = () => {
  const { user, loading, signInWithGoogle, signOutUser } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && user) {
      router.replace("/");
    }
  }, [loading, user, router]);

  if (loading) {
    return (
      <div className="auth__card">
        <h1>Loading...</h1>
        <p>Checking your session.</p>
      </div>
    );
  }

  if (user) {
    return (
      <div className="auth__card">
        <h1>Welcome back</h1>
        <p>Signed in as {user.displayName ?? user.email}.</p>
        <div className="auth__actions">
          <Link href="/" className="btn btn--primary">
            Continue to Browse
          </Link>
          <button className="btn btn--ghost" onClick={signOutUser}>
            Sign out
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="auth__card">
      <p className="badge">BabyFlix Access</p>
      <h1>Sign in to continue</h1>
      <p>Use your Google account to unlock personalized picks.</p>
      <div className="auth__actions">
        <button className="btn btn--primary auth__google" onClick={signInWithGoogle}>
          Continue with Google
        </button>
        <Link href="/" className="btn btn--ghost">
          Back to Browse
        </Link>
      </div>
      <p className="auth__note">
        We only use Google to authenticate. No posts or contacts are shared.
      </p>
    </div>
  );
};
