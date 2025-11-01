"use server";

import { cache } from "react";
import { auth } from "@shared/lib/better-auth";
import { headers } from "next/headers";

export const getSession = cache(async () => {
  return await auth.api.getSession({
    headers: await headers(),
  });
});
