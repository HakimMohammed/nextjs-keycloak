import Link from "next/link";

export default function Page() {
  return (
    <div className="min-h-[calc(100vh-8rem)] flex items-center justify-center px-4">
      <div className="text-center max-w-lg">
        <div className="w-16 h-16 rounded-2xl bg-orange-500 flex items-center justify-center shadow-lg mx-auto mb-6">
          <span className="text-white font-bold text-3xl">K</span>
        </div>
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
          Welcome to <span className="text-orange-500">Keycloak App</span>
        </h1>
        <p className="text-gray-500 dark:text-gray-400 mb-8">
          Secure authentication powered by Keycloak and Next.js
        </p>
        <Link
          href="/auth"
          className="inline-block bg-orange-500 hover:bg-orange-600 active:bg-orange-700 text-white font-semibold py-3 px-8 rounded-xl transition-colors duration-150 shadow-sm"
        >
          Get Started
        </Link>
      </div>
    </div>
  );
}
