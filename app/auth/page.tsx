import { signIn } from "@/auth";

export default function Page() {
    return (
        <div className="min-h-[calc(100vh-8rem)] flex items-center justify-center px-4">
            <div className="w-full max-w-sm">
                <div className="bg-white dark:bg-neutral-900 rounded-2xl shadow-lg border border-gray-200 dark:border-neutral-800 p-8">
                    <div className="flex flex-col items-center gap-2 mb-8">
                        <div className="w-14 h-14 rounded-2xl bg-orange-500 flex items-center justify-center shadow-md">
                            <span className="text-white font-bold text-2xl">K</span>
                        </div>
                        <h1 className="text-2xl font-bold text-gray-900 dark:text-white mt-2">
                            Welcome back
                        </h1>
                        <p className="text-gray-500 dark:text-gray-400 text-sm text-center">
                            Sign in to your account to continue
                        </p>
                    </div>

                    <form
                        action={async () => {
                            "use server";
                            await signIn("keycloak");
                        }}
                    >
                        <button
                            type="submit"
                            className="w-full bg-orange-500 hover:bg-orange-600 active:bg-orange-700 text-white font-semibold py-3 px-4 rounded-xl transition-colors duration-150 shadow-sm"
                        >
                            Sign in with Keycloak
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}
