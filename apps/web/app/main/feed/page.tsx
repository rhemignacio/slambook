"use client";

import { useEffect, useState } from "react";

type Post = {
  id: string;
  content: string;
  createdAt: string;
  author: {
    name: string | null;
    image: string | null;
    username: string | null;
  };
};

export default function FeedPage() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [newPost, setNewPost] = useState("");
  const [posting, setPosting] = useState(false);

  const loadPosts = () => {
    fetch("/api/posts")
      .then((res) => res.json())
      .then((data) => {
        setPosts(data);
        setLoading(false);
      });
  };

  useEffect(() => {
    loadPosts();
  }, []);

  const handlePost = async () => {
    if (!newPost.trim()) return;
    setPosting(true);
    await fetch("/api/posts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ content: newPost }),
    });
    setNewPost("");
    setPosting(false);
    loadPosts();
  };

  return (
    <div className="max-w-2xl mx-auto p-4">
      <h1 className="text-2xl font-bold text-primary-700 mb-6">Home Feed</h1>

      {/* Create Post Card */}
      <div className="bg-white rounded-xl shadow-sm p-4 mb-6">
        <div className="flex gap-3">
          <div className="w-10 h-10 bg-primary-100 rounded-full" />
          <input
            type="text"
            value={newPost}
            onChange={(e) => setNewPost(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handlePost()}
            placeholder="What's on your mind?"
            className="flex-1 bg-gray-100 rounded-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
          <button
            onClick={handlePost}
            disabled={posting || !newPost.trim()}
            className="px-4 py-2 bg-primary-600 text-white rounded-full text-sm font-medium disabled:opacity-50"
          >
            {posting ? "Posting..." : "Post"}
          </button>
        </div>
      </div>

      {loading && <p className="text-center text-gray-500">Loading posts...</p>}

      {!loading && posts.length === 0 && (
        <p className="text-center text-gray-500">No posts yet. Be the first to post!</p>
      )}

      <div className="space-y-4">
        {posts.map((post) => (
          <article key={post.id} className="bg-white rounded-xl shadow-sm p-4">
            <div className="flex items-center gap-3 mb-3">
              {post.author.image ? (
                <img src={post.author.image} alt="" className="w-10 h-10 rounded-full" />
              ) : (
                <div className="w-10 h-10 bg-primary-200 rounded-full" />
              )}
              <div>
                <p className="font-semibold">{post.author.name || post.author.username}</p>
                <p className="text-xs text-gray-500">
                  {new Date(post.createdAt).toLocaleString()}
                </p>
              </div>
            </div>
            <p className="text-gray-800">{post.content}</p>
          </article>
        ))}
      </div>
    </div>
  );
}