import { logger } from "@/lib/logger";
import type { NextAuthConfig } from "next-auth";
import "next-auth/jwt";
import Keycloak from "next-auth/providers/keycloak";

declare module "next-auth" {
    interface Session {
        error?: "RefreshTokenError";
    }
}

declare module "next-auth/jwt" {
    interface JWT {
        access_token: string;
        expires_at: number;
        refresh_token?: string;
        error?: "RefreshTokenError";
    }
}
const LOG_PREFIX = "[AuthConfig]";

export const authConfig = {
    providers: [Keycloak({})],
    pages: {
        signIn: "/api/auth/signin",
    },
    callbacks: {
        authorized({ auth, request: { nextUrl } }) {
            const isLoggedIn = !!auth?.user;
            const hasTokenError = auth?.error === "RefreshTokenError";
            const isOnDashboard = nextUrl.pathname.startsWith("/home");
            if (isOnDashboard) {
                if (isLoggedIn && !hasTokenError) {
                    logger.info(`${LOG_PREFIX} User is authenticated, allowing access to dashboard`);
                    return true;
                }
                if (hasTokenError) {
                    logger.warn(`${LOG_PREFIX} Token refresh failed, redirecting to login page`);
                } else {
                    logger.warn(`${LOG_PREFIX} User is not authenticated, redirecting to login page`);
                }
                return false; // Redirect unauthenticated users to login page
            } else if (isLoggedIn && !hasTokenError) {
                logger.info(`${LOG_PREFIX} User is authenticated, redirecting to dashboard`);
                return Response.redirect(new URL("/home", nextUrl));
            }
            return true;
        },
        async jwt({ token, account }) {
            if (account) {
                logger.info(`${LOG_PREFIX} Processing first-time login`);
                // First-time login, save the `access_token`, its expiry and the `refresh_token`
                if (!account.access_token || !account.expires_at) {
                    throw new TypeError("Missing access_token or expires_at");
                }
                return {
                    ...token,
                    access_token: account.access_token,
                    expires_at: account.expires_at,
                    refresh_token: account.refresh_token,
                };
            } else if (Date.now() < token.expires_at * 1000) {
                // Subsequent logins, but the `access_token` is still valid
                logger.info(`${LOG_PREFIX} Using existing access_token, no need to refresh`);
                return token;
            } else {
                // Subsequent logins, but the `access_token` has expired, try to refresh it
                if (!token.refresh_token) {
                    logger.error(`${LOG_PREFIX} No refresh_token available, cannot refresh access_token`);
                    throw new TypeError("Missing refresh_token");
                }
                try {
                    logger.info(`${LOG_PREFIX} Attempting to refresh access_token using refresh_token`);
                    const response = await fetch(process.env.AUTH_KEYCLOAK_ISSUER + "/protocol/openid-connect/token", {
                        method: "POST",
                        body: new URLSearchParams({
                            client_id: process.env.AUTH_KEYCLOAK_ID!,
                            client_secret: process.env.AUTH_KEYCLOAK_SECRET!,
                            grant_type: "refresh_token",
                            refresh_token: token.refresh_token!,
                        }),
                    });

                    const tokensOrError = await response.json();

                    if (!response.ok) throw tokensOrError;

                    const newTokens = tokensOrError as {
                        access_token: string;
                        expires_in: number;
                        refresh_token?: string;
                    };

                    logger.info(`${LOG_PREFIX} Successfully refreshed access_token`);
                    return {
                        ...token,
                        access_token: newTokens.access_token,
                        expires_at: Math.floor(Date.now() / 1000 + newTokens.expires_in),
                        // Some providers only issue refresh tokens once, so preserve if we did not get a new one
                        refresh_token: newTokens.refresh_token ? newTokens.refresh_token : token.refresh_token,
                    };
                } catch (error) {
                    logger.error(`${LOG_PREFIX} Error refreshing access_token`);
                    logger.error(error instanceof Error ? error.stack : error);
                    // If we fail to refresh the token, return an error so we can handle it on the page
                    token.error = "RefreshTokenError";
                    return token;
                }
            }
        },
        async session({ session, token }) {
            session.error = token.error;
            return session;
        },
    },
} satisfies NextAuthConfig;
