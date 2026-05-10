import DeleteUserForm from "@/components/delete-user-form";
import InviteUserForm from "@/components/invite-user-form";
import keycloakAdmin from "@/lib/keycloak";

export default async function Page() {
    const users = await keycloakAdmin.users.find();
    return (
        <div className="max-w-6xl mx-auto px-6 py-12">
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-8">Users</h1>

            <div className="flex gap-8 items-start">
                {/* Left — Invite form */}
                <section className="w-80 shrink-0">
                    <div className="bg-white dark:bg-neutral-900 rounded-xl border border-gray-200 dark:border-neutral-800 shadow-sm p-6">
                        <h2 className="text-base font-semibold text-gray-900 dark:text-white mb-1">Invite a User</h2>
                        <p className="text-sm text-gray-500 dark:text-gray-400 mb-5">
                            Send an invitation to join your organization.
                        </p>
                        <InviteUserForm />
                    </div>
                </section>

                {/* Right — Users list */}
                <section className="flex-1 min-w-0">
                    <div className="bg-white dark:bg-neutral-900 rounded-xl border border-gray-200 dark:border-neutral-800 shadow-sm overflow-hidden">
                        {users.length === 0 ? (
                            <p className="text-gray-500 dark:text-gray-400 text-sm p-6">No users found.</p>
                        ) : (
                            <ul className="divide-y divide-gray-100 dark:divide-neutral-800">
                                {users.map(user => (
                                    <li key={user.id} className="flex items-center gap-3 px-6 py-4">
                                        <>
                                            <div className="w-8 h-8 rounded-full bg-orange-100 dark:bg-orange-900/30 flex items-center justify-center shrink-0">
                                                <span className="text-orange-600 dark:text-orange-400 text-xs font-semibold uppercase">
                                                    {user.email?.[0] ?? "?"}
                                                </span>
                                            </div>
                                            <span className="text-sm text-gray-800 dark:text-gray-200">
                                                {user.email}
                                            </span>
                                        </>
                                        <DeleteUserForm id={user.id!} />
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>
                </section>
            </div>
        </div>
    );
}
