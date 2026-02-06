"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useAuth } from "@/components/AuthProvider";

const initialsFromName = (name?: string | null) => {
  if (!name) return "?";
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
};

export const Header = () => {
  const { user, loading, signInWithGoogle, signOutUser } = useAuth();
  const [query, setQuery] = useState("");
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    if (pathname === "/search") {
      setQuery(searchParams.get("q") ?? "");
    }
  }, [pathname, searchParams]);

  const onSearchSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = query.trim();
    if (trimmed.length === 0) {
      router.push("/search");
      return;
    }
    router.push(`/search?q=${encodeURIComponent(trimmed)}`);
  };

  return (
    <header className="header">
      <div className="header__inner">
        <Link href="/" className="logo">
          BabyFlix
        </Link>
        <nav className="nav">
          <Link href="#trending">Trending</Link>
          <Link href="#new">New</Link>
          <Link href="#top">Top Rated</Link>
          <Link href="#originals">Originals</Link>
          <Link href="/favorites">My List</Link>
        </nav>
        <div className="header__actions">
          <form className="searchbar" onSubmit={onSearchSubmit}>
            <input
              type="search"
              placeholder="Search titles"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
            <button type="submit" aria-label="Search">
              ⌕
            </button>
          </form>
          <button className="ghost">Kids</button>
          <button className="ghost">DVD</button>
          {!loading && user ? (
            <>
              <span className="user-name">
                {user.displayName ?? user.email ?? "Member"}
              </span>
              <button className="ghost" onClick={signOutUser}>
                Sign out
              </button>
              <div className="avatar">
                {user.photoURL ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={user.photoURL} alt={user.displayName ?? "User"} />
                ) : (
                  initialsFromName(user.displayName ?? user.email)
                )}
              </div>
            </>
          ) : (
            <button className="ghost" onClick={signInWithGoogle}>
              Sign in
            </button>
          )}
        </div>
      </div>
    </header>
  );
};
