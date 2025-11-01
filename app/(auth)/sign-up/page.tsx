import type { Metadata } from "next";
import { SignUpForm } from "@features/auth-form";

export const metadata: Metadata = {
  title: "Create account",
};

export default function LoginPage() {
  return <SignUpForm />;
}
