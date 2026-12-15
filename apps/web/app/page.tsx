import Link from "next/link";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8">
      <div className="text-center max-w-2xl">
        <h1 className="text-5xl font-bold text-primary-700 mb-4">
          Slambook
        </h1>
        <p className="text-xl text-gray-600 mb-2">
          A Philippine-first social network
        </p>
        <p className="text-lg text-gray-500 mb-8 italic">
          Inspired by the classic Filipino slam book tradition
        </p>
        
        <div className="flex gap-4 justify-center">
          <Link
            href="/auth/login"
            className="px-6 py-3 bg-primary-600 text-white rounded-lg font-medium hover:bg-primary-700 transition"
          >
            Log In
          </Link>
          <Link
            href="/auth/register"
            className="px-6 py-3 border-2 border-primary-600 text-primary-600 rounded-lg font-medium hover:bg-primary-50 transition"
          >
            Sign Up
          </Link>
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
          <div className="p-4 bg-white rounded-xl shadow-sm">
            <h3 className="font-semibold text-primary-700 mb-2">Slam Page</h3>
            <p className="text-sm text-gray-600">
              Your personal digital scrapbook where friends leave dedications, photos, and memories.
            </p>
          </div>
          <div className="p-4 bg-white rounded-xl shadow-sm">
            <h3 className="font-semibold text-primary-700 mb-2">Barkada & Family</h3>
            <p className="text-sm text-gray-600">
              Built for how Filipinos actually connect — groups, family trees, and OFW mode.
            </p>
          </div>
          <div className="p-4 bg-white rounded-xl shadow-sm">
            <h3 className="font-semibold text-primary-700 mb-2">Taglish Native</h3>
            <p className="text-sm text-gray-600">
              Speaks your language. Designed for local payments, culture, and community.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
