import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { apiKey, organization, openAPI } from "better-auth/plugins";
import { nextCookies } from "better-auth/next-js";
import { prisma } from "../prisma/prisma";

export const auth = betterAuth({
  appName: "Commsy",
  plugins: [apiKey(), organization(), openAPI(), nextCookies()],
  emailAndPassword: { enabled: true },
  baseURL: process.env.BETTER_AUTH_URL,
  secret: process.env.BETTER_AUTH_SECRET,
  database: prismaAdapter(prisma, {
    provider: "postgresql",
  }),
});
