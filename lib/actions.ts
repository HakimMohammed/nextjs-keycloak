"use server";

import { logger } from "@/lib/logger";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";

const LOG_PREFIX = "[Actions]";

export type State = {
    errors?: {
        email?: { errors: string[] };
    };
    message?: string | null;
};

const InviteSchema = z.object({
    email: z.email().endsWith("@hepheos.com", "Email must be a @hepheos.com address"),
});

export async function inviteUser(prevState: State, formData: FormData) {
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

    logger.info(`${LOG_PREFIX} Inviting user with email: ${validatedData.data.email}`);
    revalidatePath("/invite");
    redirect("/invite");
}
