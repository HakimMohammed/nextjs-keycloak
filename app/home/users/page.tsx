import InviteUserForm from "@/components/invite-user-form";

export default function Page() {
    return (
        <main>
            <section>
                <h1>Invitation Form</h1>
                <p>Fill in the form to invite users to join your organization.</p>
            </section>
            <section>
                <InviteUserForm />
            </section>
        </main>
    );
}
