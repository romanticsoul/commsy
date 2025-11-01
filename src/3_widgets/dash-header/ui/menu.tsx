"use client";
import { usePathname } from "next/navigation";
import { Tabs, TabsList, TabsTrigger } from "@shared/ui/tabs";
import Link from "next/link";
import type { ClassValue } from "clsx";
import { PRIVATE_ROUTES } from "@app/routes";
import { cn } from "@shared/lib/utils";

export function Menu({ className }: { className?: ClassValue }) {
  const pathname = usePathname();
  return (
    <Tabs defaultValue={pathname} className={cn(className)}>
      <TabsList className="h-14 rounded-full">
        <TabsTrigger
          asChild
          value={PRIVATE_ROUTES.DASHBOARD}
          className="rounded-full px-4"
        >
          <Link href={PRIVATE_ROUTES.DASHBOARD}>Overview</Link>
        </TabsTrigger>
        <TabsTrigger
          asChild
          value={PRIVATE_ROUTES.COMMENTS}
          className="rounded-full px-4"
        >
          <Link href={PRIVATE_ROUTES.COMMENTS}>Comments</Link>
        </TabsTrigger>
        <TabsTrigger
          asChild
          value={PRIVATE_ROUTES.DOCUMENTATION}
          className="rounded-full px-4"
        >
          <Link href={PRIVATE_ROUTES.DOCUMENTATION}>API Documentation</Link>
        </TabsTrigger>
        <TabsTrigger
          asChild
          value={PRIVATE_ROUTES.SETTINGS}
          className="rounded-full px-4"
        >
          <Link href={PRIVATE_ROUTES.SETTINGS}>Settings</Link>
        </TabsTrigger>
      </TabsList>
    </Tabs>
  );
}
