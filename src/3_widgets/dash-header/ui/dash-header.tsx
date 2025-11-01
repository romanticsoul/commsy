import { LogOut } from "lucide-react";
import { Button } from "@shared/ui/button";
import { UserPreview } from "@entities/user";
import { Menu } from "./menu";
import { Logo } from "@shared/ui/logo";

export function DashHeader() {
  return (
    <header className="py-8">
      <div className="container grid grid-cols-8 gap-4 items-center">
        <Logo className="col-span-2" />
        <Menu className="col-span-4" />
        <div className="flex gap-4 col-span-2 ">
          <UserPreview className="flex-1" />
          <Button
            size="icon"
            variant="outline"
            className="rounded-full size-14"
          >
            <LogOut className="size-5" />
          </Button>
        </div>
      </div>
    </header>
  );
}
