import { auth } from "@/auth";
import Link from "next/link";

export default async function Page() {
    const session = await auth();
    const user = session?.user;
    return (
        <div>
            <h1>Welcome to the Home {user?.name}</h1>
            <p>This page is protected and requires authentication.</p>

            <section>
                <Link href="/home/users">Go to Users Page</Link>
            </section>
        </div>
    );
}
