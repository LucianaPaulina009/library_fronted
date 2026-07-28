"use client";

import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { useFormStatus } from "react-dom";

type SubmitButtonProps = {
  text: string;
  pendingText: string;
  className?: string;
};

export default function SubmitButton({ text, pendingText, className }: SubmitButtonProps) {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className={className}>
      {pending ? pendingText : text}
      {pending && <Spinner className="ml-2 size-4 text-primary-foreground" />}
    </Button>
  );
}
