"use client";

import { inviteUser, type State } from "@/lib/actions";
import { useActionState } from "react";

export default function InviteUserForm() {
    const initialState: State = {
        message: null,
        errors: {},
    };

    const [state, formAction] = useActionState(inviteUser, initialState);
    return (
        <form action={formAction} className="space-y-4">
            <div>
                <label
                    htmlFor="email"
                    className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
                >
                    Email address
                </label>
                <input
                    type="text"
                    id="email"
                    name="email"
                    aria-describedby="invite-error"
                    placeholder="user@example.com"
                    className="w-full px-4 py-2.5 rounded-lg border border-gray-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-gray-900 dark:text-white placeholder-gray-400 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition"
                />
                <div id="invite-error" aria-live="polite" aria-atomic="true">
                    {state.errors?.email?.errors &&
                        state.errors.email.errors.map((error: string) => (
                            <p className="mt-1.5 text-sm text-red-500" key={error}>
                                {error}
                            </p>
                        ))}
                </div>
            </div>
            {state.message && (
                <p className="text-sm text-green-600 dark:text-green-400">{state.message}</p>
            )}
            <button
                type="submit"
                className="w-full bg-orange-500 hover:bg-orange-600 active:bg-orange-700 text-white font-semibold py-2.5 px-4 rounded-lg transition-colors duration-150 text-sm shadow-sm"
            >
                Send Invitation
            </button>
        </form>
    );
}
