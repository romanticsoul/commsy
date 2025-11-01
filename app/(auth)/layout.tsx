import Link from "next/link";
import { PUBLIC_ROUTES } from "@app/routes";
import { Logo } from "@shared/ui/logo";

export default async function AuthLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <main className="bg-background flex min-h-svh flex-col items-center justify-center gap-6 p-6 md:p-10">
      <Link href={PUBLIC_ROUTES.MAIN}>
        <Logo />
      </Link>
      <div className="w-full max-w-sm">{children}</div>
    </main>
  );
}
