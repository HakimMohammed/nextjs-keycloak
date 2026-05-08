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
        <form action={formAction}>
            <label htmlFor="email">Email:</label>
            <input type="text" id="email" name="email" aria-describedby="invite-error"/>
            <div id="invite-error" aria-live="polite" aria-atomic="true">
                {state.errors?.email?.errors &&
                    state.errors.email.errors.map((error: string) => (
                        <p className="mt-2 text-sm text-red-500" key={error}>
                            {error}
                        </p>
                    ))}
            </div>
            <button type="submit">Send Invitation</button>
        </form>
    );
}
