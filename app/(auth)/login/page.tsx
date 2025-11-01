import type { Metadata } from "next";
import { LoginForm } from "@features/auth-form";

export const metadata: Metadata = {
  title: "Login",
};

export default function LoginPage() {
  return <LoginForm />;
}
