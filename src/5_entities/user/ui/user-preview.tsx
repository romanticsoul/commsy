import { Avatar, AvatarFallback, AvatarImage } from "@shared/ui/avatar";
import { cn } from "@shared/lib/utils";
import { getSession } from "../api/getSession";

export async function UserPreview({
  className,
  ...props
}: React.ComponentProps<"div">) {
  const data = await getSession();

  if (!data) return;
  const { user } = data;

  return (
    <div
      className={cn(
        "h-14 border p-1 gap-2 pr-4 items-center flex border-border rounded-full bg-secondary",
        className
      )}
      {...props}
    >
      <Avatar className="h-full w-auto border border-border">
        <AvatarImage src={user.image!} alt={`avatar ${user.name}`} />
        <AvatarFallback>{user.name?.charAt(0).toUpperCase()}</AvatarFallback>
      </Avatar>
      <div className="flex flex-col">
        <p className="text-sm font-medium">{user.name}</p>
        <p className="text-xs font-medium text-muted-foreground">
          {user.email}
        </p>
      </div>
    </div>
  );
}
