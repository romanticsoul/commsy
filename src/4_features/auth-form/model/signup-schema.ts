import { z } from "zod";

export const signUpSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  password: z
    .string()
    .max(100)
    .regex(
      /^(?=.*[a-z])(?=.*\d)(?=.*[!@#$%^&*()_\-+=\[\]{};':"\\|,.<>/?]).{6,}$/,
      "Password must be at least 6 characters long and include a lowercase letter, a number, and a special character"
    ),
});

export type SignUpSchema = z.infer<typeof signUpSchema>;
export type SignUpError = Partial<
  Record<keyof SignUpSchema, string | undefined>
> & {
  root?: string;
};
