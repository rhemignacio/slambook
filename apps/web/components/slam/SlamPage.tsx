"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";

interface SlamPageProps {
  username: string;
}

type UserData = {
  id: string;
  username: string | null;
  displayName: string | null;
  name: string | null;
  image: string | null;
  bio: string | null;
};

export function SlamPage({ username }: SlamPageProps) {
  const { data: session } = useSession();
  const [user, setUser] = useState<UserData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/users/${username}`)
      .then((res) => res.json())
      .then((data) => {
        setUser(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [username]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-500">Loading Slam Page...</p>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-500">User not found</p>
      </div>
    );
  }

  const displayName = user.displayName || user.name || user.username;

  return (
    <div className="min-h-screen slam-page">
      <div className="max-w-3xl mx-auto p-4 md:p-8">
        {/* Header */}
        <div className="bg-white/90 backdrop-blur rounded-2xl shadow-lg p-6 mb-6">
          <div className="flex items-center gap-4">
            {user.image ? (
              <img
                src={user.image}
                alt={displayName || ""}
                className="w-20 h-20 rounded-full"
              />
            ) : (
              <div className="w-20 h-20 bg-primary-200 rounded-full flex items-center justify-center text-2xl font-bold text-primary-700">
                {(displayName || username).charAt(0).toUpperCase()}
              </div>
            )}
            <div>
              <h1 className="text-3xl font-bold text-primary-800">
                {displayName}
              </h1>
              <p className="text-gray-600">@{user.username}</p>
              {user.bio && <p className="text-gray-700 mt-2">{user.bio}</p>}
            </div>
          </div>

          {session?.user && session.user.email !== user.username && (
            <button className="mt-4 px-5 py-2 bg-primary-600 text-white rounded-full font-medium hover:bg-primary-700">
              Slam this page
            </button>
          )}
        </div>

        {/* Placeholder for slam entries */}
        <div className="bg-white/95 rounded-xl p-8 text-center text-gray-500">
          No slam entries yet. Be the first to slam this page!
        </div>
      </div>
    </div>
  );
}