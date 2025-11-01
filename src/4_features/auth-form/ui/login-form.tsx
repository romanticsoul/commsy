"use client";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { PUBLIC_ROUTES } from "@app/routes";
import { cn } from "@shared/lib/utils";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@shared/ui/form";
import { Input } from "@shared/ui/input";
import { OAuthButtons } from "./oauth-buttons";
import { loginSchema, type LoginSchema } from "../model/login-schema";
import { loginUser } from "../api/loginUser";
import { TermsNotice } from "./terms-notice";
import { OrSeparator } from "./or-separator";
import { SubmitButton } from "./submit-button";

export function LoginForm({
  className,
  ...props
}: React.ComponentProps<"div">) {
  const form = useForm<LoginSchema>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  async function onSubmit(values: LoginSchema) {
    const errors = await loginUser(values);
    if (errors) {
      for (const [key, message] of Object.entries(errors)) {
        if (message) {
          form.setError(key as keyof LoginSchema, { message });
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
              <h1 className="text-xl font-black">Sign In.</h1>
              <div className="text-center text-sm">
                Don&apos;t have an account?{" "}
                <Link
                  href={PUBLIC_ROUTES.SIGNUP}
                  className="underline underline-offset-4"
                >
                  Sign up
                </Link>
              </div>
            </div>
            <div className="flex flex-col gap-6">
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
              <SubmitButton loading={isLoading}>Login</SubmitButton>
            </div>
            <OrSeparator />
            <OAuthButtons />
          </div>
        </form>
      </Form>
      <TermsNotice />
    </div>
  );
}
