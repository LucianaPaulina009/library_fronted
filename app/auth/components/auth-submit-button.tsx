"use client";

import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { Spinner } from "@/components/ui/spinner";
import { useFormStatus } from "react-dom";

type SubmitButtonProps = {
  text: string;
  pendingText: string;
};

export default function AuthSubmitButton({ text, pendingText }: SubmitButtonProps) {
  const { pending } = useFormStatus();
  return (
    <Field>
      <Button type="submit" disabled={pending}>
        {pending ? pendingText : text}
        {pending && <Spinner className="size-4" />}
      </Button>
    </Field>
  );
}
