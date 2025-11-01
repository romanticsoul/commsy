"use server";
import { redirect } from "next/navigation";
import { APIError } from "better-auth/api";
import { PRIVATE_ROUTES } from "@app/routes";
import { auth } from "@shared/lib/better-auth";
import {
  loginSchema,
  type LoginSchema,
  type LoginError,
} from "../model/login-schema";

export async function loginUser(
  values: LoginSchema
): Promise<LoginError | void> {
  const fields = loginSchema.safeParse(values);

  if (!fields.success) {
    const fieldErrors = fields.error.flatten().fieldErrors;
    return {
      email: fieldErrors.email?.[0],
      password: fieldErrors.password?.[0],
    };
  }

  const { email, password } = fields.data;

  try {
    await auth.api.signInEmail({
      body: { email, password },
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
        default:
          return {
            root: error.message,
          };
      }
    }
  }
  redirect(PRIVATE_ROUTES.DASHBOARD);
}
