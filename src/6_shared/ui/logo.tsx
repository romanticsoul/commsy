import { cn } from "@shared/lib/utils";
import { ClassValue } from "clsx";
import { Circle } from "lucide-react";

type LogoProps = {
  className?: ClassValue;
};

export function IconLogo({ className }: LogoProps) {
  return (
    <Circle
      strokeWidth={3}
      className={cn(
        "size-8 p-2 shrink-0 text-white bg-black rounded-full",
        className
      )}
    />
  );
}

export function Logo({ className }: LogoProps) {
  return (
    <div className={cn("flex items-center gap-1", className)}>
      {/* <IconLogo /> */}
      <span className="font-black text-xl">cömmsy.</span>
    </div>
  );
}
