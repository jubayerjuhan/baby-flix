"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/components/AuthProvider";

export const AuthGate = ({ children }: { children: React.ReactNode }) => {
  const { user, loading } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (!loading && !user && pathname !== "/login") {
      router.push("/login");
    }
  }, [loading, user, pathname, router]);

  if (loading) {
    return (
      <div className="auth auth--loading">
        <div className="auth__card">
          <h1>Loading...</h1>
          <p>Checking your session.</p>
        </div>
      </div>
    );
  }

  if (!user && pathname !== "/login") {
    return (
      <div className="auth auth--loading">
        <div className="auth__card">
          <h1>Redirecting...</h1>
          <p>Taking you to the login screen.</p>
        </div>
      </div>
    );
  }

  return <>{children}</>;
};
