"use server";
import { redirect } from "next/navigation";
import { APIError } from "better-auth/api";
import { auth } from "@shared/lib/better-auth";
import { PRIVATE_ROUTES } from "@app/routes";
import {
  signUpSchema,
  type SignUpSchema,
  type SignUpError,
} from "../model/signup-schema";

export async function createUser(
  values: SignUpSchema
): Promise<SignUpError | void> {
  const fields = signUpSchema.safeParse(values);

  if (!fields.success) {
    const fieldErrors = fields.error.flatten().fieldErrors;
    return {
      name: fieldErrors.name?.[0],
      email: fieldErrors.email?.[0],
      password: fieldErrors.password?.[0],
    };
  }

  const { name, email, password } = fields.data;

  try {
    const { user } = await auth.api.signUpEmail({
      body: { name, email, password },
    });

    await auth.api.createOrganization({
      body: {
        userId: user.id,
        name: "Personal",
        slug: "personal",
      },
    });
  } catch (error) {
    if (error instanceof APIError) {
      console.log(error);
      switch (error.status) {
        case "UNAUTHORIZED":
          return {
            email: error.message,
            password: error.message,
          };
        case "UNPROCESSABLE_ENTITY":
          return {
            email: "This email is already registered",
          };

        default:
          return {
            root: error.message,
          };
      }
    }
  }

  redirect(PRIVATE_ROUTES.DASHBOARD);
}
