import { PUBLIC_ROUTES } from "@app/routes";
import { Logo } from "@shared/ui/logo";
import { Button } from "@shared/ui/button";
import Link from "next/link";

export function LandingHeader() {
  return (
    <header className="border-b border-border">
      <div className="flex container items-center justify-between p-4">
        <Link href={PUBLIC_ROUTES.MAIN}>
          <Logo />
        </Link>
        <div className="flex gap-2">
          <Button asChild size="lg" variant="outline" className="rounded-full">
            <Link href={PUBLIC_ROUTES.SIGNIN}>Sign In</Link>
          </Button>
          <Button asChild size="lg" className="rounded-full">
            <Link href={PUBLIC_ROUTES.SIGNUP}>Get Started</Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
