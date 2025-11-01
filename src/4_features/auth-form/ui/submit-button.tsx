import { Button, type ButtonProps } from "@shared/ui/button";

export function SubmitButton(props: ButtonProps) {
  return (
    <Button
      type="submit"
      size="lg"
      loading
      className="rounded-full w-full"
      {...props}
    />
  );
}
