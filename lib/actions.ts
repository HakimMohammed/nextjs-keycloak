"use server";

import { logger } from "@/lib/logger";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import keycloakAdmin from "./keycloak";

export type State = {
    errors?: {
        email?: { errors: string[] };
    };
    message?: string | null;
};

const InviteSchema = z.object({
    email: z.email(),
});

export async function inviteUser(prevState: State, formData: FormData) {
    const LOG_PREFIX = "[User Invitation Action] ";
    logger.info(LOG_PREFIX + "Inviting Process Started...");
    const validatedData = InviteSchema.safeParse({
        email: formData.get("email"),
    });

    // If form validation fails, return errors early. Otherwise, continue.
    if (!validatedData.success) {
        logger.error("Validation failed for inviting user.");
        logger.error(JSON.stringify(z.treeifyError(validatedData.error)));
        return {
            errors: z.treeifyError(validatedData.error).properties,
            message: "Missing Fields. Failed to Invite User.",
        };
    }

    try {
        logger.info(LOG_PREFIX + "Creating user in Keycloak...");

        const createUserResponse = await keycloakAdmin.users.create({
            email: validatedData.data.email,
            username: validatedData.data.email,
            enabled: true,
            emailVerified: false,
        });

        if (!createUserResponse.id) {
            throw new Error(`Keycloak error creating user: ${JSON.stringify(createUserResponse)}`);
        }

        await keycloakAdmin.users.executeActionsEmail({
            id: createUserResponse.id,
            clientId: process.env.KEYCLOAK_CLIENT_ID!,
            redirectUri: `${process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000"}/home`,
            actions: ["UPDATE_PROFILE", "UPDATE_PASSWORD", "VERIFY_EMAIL"],
        });

        logger.info(LOG_PREFIX + "Successfully created user in Keycloak.");
    } catch (error: unknown) {
        logger.error(LOG_PREFIX + (error instanceof Error ? error.message : String(error)));
    } finally {
        logger.info(LOG_PREFIX + "Inviting Process Completed");
        revalidatePath("/users");
        redirect("/home/users");
    }
}

export async function deleteUser(id: string) {
    const LOG_PREFIX = "[User Deletion Action] ";
    logger.info(LOG_PREFIX + `Deleting user with ID: ${id}...`);
    try {
        const credentials = await keycloakAdmin.users.getCredentials({ id });
        logger.info(
            LOG_PREFIX + `Fetched credentials for user ID: ${id}. Total credentials found: ${credentials.length}`,
        );
        logger.info(LOG_PREFIX + `Credentials details: ${JSON.stringify(credentials)}`);
        const credentialId = credentials[0].id!;
        logger.info(LOG_PREFIX + `Deleting credentials with ID: ${credentialId}...`);
        await keycloakAdmin.users.deleteCredential({ id, credentialId });
        await keycloakAdmin.users.del({ id });
    } catch (error: unknown) {
        logger.error(LOG_PREFIX + (error instanceof Error ? error.message : String(error)));
    } finally {
        logger.info(LOG_PREFIX + "Deletion Process Completed");
        revalidatePath("/users");
        redirect("/home/users");
    }
}
