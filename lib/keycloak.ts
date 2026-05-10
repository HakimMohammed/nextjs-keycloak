import KeycloakAdminClient from "@keycloak/keycloak-admin-client";

const keycloakAdmin = new KeycloakAdminClient({
    baseUrl: process.env.KEYCLOAK_BASE_URL,
    realmName: process.env.KEYCLOAK_REALM,
});

await keycloakAdmin.auth({
    grantType: "client_credentials",
    clientId: process.env.KEYCLOAK_CLIENT_ID!,
    clientSecret: process.env.KEYCLOAK_CLIENT_SECRET!,
});

export default keycloakAdmin;
