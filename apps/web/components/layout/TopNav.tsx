"use client";

import { useSession, signOut } from "next-auth/react";
import Link from "next/link";
import { useEffect, useState } from "react";

export function TopNav() {
  const { data: session } = useSession();
  const [username, setUsername] = useState<string | null>(null);

  useEffect(() => {
    if (session?.user?.email) {
      fetch("/api/me")
        .then((res) => res.json())
        .then((data) => setUsername(data.username));
    }
  }, [session]);

  return (
    <nav className="bg-white border-b border-gray-200 px-4 py-3">
      <div className="max-w-5xl mx-auto flex items-center justify-between">
        <Link href="/" className="text-xl font-bold text-primary-700">
          Slambook
        </Link>

        <div className="flex items-center gap-4">
          {session?.user ? (
            <>
              {username && (
                <Link
                  href={`/main/slam/${username}`}
                  className="text-sm text-primary-600 hover:underline"
                >
                  My Slam Page
                </Link>
              )}
              <div className="flex items-center gap-2">
                {session.user.image && (
                  <img
                    src={session.user.image}
                    alt={session.user.name || "User"}
                    className="w-8 h-8 rounded-full"
                  />
                )}
                <span className="text-sm font-medium text-gray-700">
                  {session.user.name}
                </span>
              </div>
              <button
                onClick={() => signOut({ callbackUrl: "/" })}
                className="text-sm text-gray-600 hover:text-gray-900"
              >
                Logout
              </button>
            </>
          ) : (
            <Link
              href="/auth/login"
              className="text-sm font-medium text-primary-600 hover:text-primary-700"
            >
              Log In
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}