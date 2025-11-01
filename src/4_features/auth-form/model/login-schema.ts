import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1, "Invalid password").max(100),
});

export type LoginSchema = z.infer<typeof loginSchema>;
export type LoginError = Partial<
  Record<keyof LoginSchema, string | undefined>
> & {
  root?: string;
};
