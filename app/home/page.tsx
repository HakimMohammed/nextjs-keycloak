import { auth, signIn } from "@/auth";

export default async function Page() {
    const session = await auth();
    if (session?.error === "RefreshTokenError") {
        await signIn("keycloak");
    }
    const user = session?.user;
    return (
        <div>
            <h1>Welcome to the Home {user?.name}</h1>
            <p>This page is protected and requires authentication.</p>

            <div>{JSON.stringify(session, null, 2)}</div>
        </div>
    );
}
