import { authConfig } from "@/auth.config";
import NextAuth from "next-auth";

import Keycloak from "next-auth/providers/keycloak";

export const { handlers, signIn, signOut, auth } = NextAuth({
    ...authConfig,
    providers: [Keycloak],
});
