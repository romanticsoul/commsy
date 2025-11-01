"use client";

import Link from "next/link";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { cn } from "@shared/lib/utils";
import { Input } from "@shared/ui/input";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@shared/ui/form";
import { PUBLIC_ROUTES } from "@app/routes";
import { OAuthButtons } from "./oauth-buttons";
import { createUser } from "../api/createUser";
import { signUpSchema, type SignUpSchema } from "../model/signup-schema";
import { TermsNotice } from "./terms-notice";
import { OrSeparator } from "./or-separator";
import { SubmitButton } from "./submit-button";

export function SignUpForm({
  className,
  ...props
}: React.ComponentProps<"div">) {
  const form = useForm<SignUpSchema>({
    resolver: zodResolver(signUpSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
    },
  });

  async function onSubmit(values: SignUpSchema) {
    const errors = await createUser(values);
    if (errors) {
      for (const [key, message] of Object.entries(errors)) {
        if (message) {
          form.setError(key as keyof SignUpSchema, { message });
        }
      }
    }
  }

  const isLoading =
    form.formState.isLoading ||
    form.formState.isSubmitting ||
    form.formState.isValidating;

  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <div className="flex flex-col gap-6">
            <div className="flex flex-col items-center gap-2">
              <h1 className="text-xl font-black">Sign Up.</h1>
              <div className="text-center text-sm">
                Already have an account?{" "}
                <Link
                  href={PUBLIC_ROUTES.SIGNIN}
                  className="underline underline-offset-4"
                >
                  Sign in
                </Link>
              </div>
            </div>

            <div className="flex flex-col gap-6">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem className="grid gap-2">
                    <FormLabel>Username</FormLabel>
                    <FormControl>
                      <Input type="text" placeholder="John Doe" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem className="grid gap-2">
                    <FormLabel>Email</FormLabel>
                    <FormControl>
                      <Input
                        type="email"
                        placeholder="example@email.com"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem className="grid gap-2">
                    <FormLabel>Password</FormLabel>
                    <FormControl>
                      <Input type="text" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <SubmitButton loading={isLoading}>Create account</SubmitButton>
            </div>
            <OrSeparator />
            <OAuthButtons />
          </div>
        </form>
        <TermsNotice />
      </Form>
    </div>
  );
}
