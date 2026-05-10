import SignOut from "@/components/sign-out-form";
import ThemeToggle from "@/components/theme-toggle";

export default function Header() {
    return (
        <header className="bg-white dark:bg-neutral-900 border-b border-orange-200 dark:border-orange-900 shadow-sm">
            <div className="max-w-6xl mx-auto px-6 py-4 flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-orange-500 flex items-center justify-center">
                    <span className="text-white font-bold text-sm">K</span>
                </div>
                <span className="font-semibold text-lg text-gray-900 dark:text-white">Keycloak App</span>
                <div className="ml-auto">
                    <ThemeToggle />
                    <SignOut />
                </div>
            </div>
        </header>
    );
}
