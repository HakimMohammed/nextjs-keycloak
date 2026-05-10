import { auth } from "@/auth";
import Link from "next/link";

export default async function Page() {
    const session = await auth();
    const user = session?.user;
    return (
        <div className="max-w-6xl mx-auto px-6 py-12">
            <div className="mb-10">
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                    Welcome back,{" "}
                    <span className="text-orange-500">{user?.name ?? "User"}</span>
                </h1>
                <p className="mt-2 text-gray-500 dark:text-gray-400">
                    You are authenticated and authorized to access this area.
                </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Link
                    href="/home/users"
                    className="group bg-white dark:bg-neutral-900 border border-gray-200 dark:border-neutral-800 rounded-xl p-6 shadow-sm hover:border-orange-400 hover:shadow-md transition-all duration-150"
                >
                    <div className="w-10 h-10 rounded-lg bg-orange-100 dark:bg-orange-900/30 flex items-center justify-center mb-4">
                        <svg className="w-5 h-5 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                    </div>
                    <h2 className="font-semibold text-gray-900 dark:text-white group-hover:text-orange-500 transition-colors">
                        Users
                    </h2>
                    <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                        Manage and invite users to your organization
                    </p>
                </Link>
            </div>
        </div>
    );
}
