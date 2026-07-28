import {
  FieldDescription,
  FieldGroup,
  FieldSeparator,
} from "@/components/ui/field";
import HeaderText from "../components/header-text";
import { SignupForm } from "./signup-form";
import { AuthLink } from "../components/auth-link";
import SocialSignInButtons from "../components/social-sign-in-buttons";

export default function SignupPage() {
  return (
    <div className="flex min-h-svh flex-col items-center justify-center gap-6 bg-background p-6 md:p-10">
      <div className="flex flex-col items-center gap-2 text-center">
        <HeaderText
          title="Crear cuenta"
          description="Completa tus datos para registrarte."
        />
        <FieldDescription>
          ¿Ya tienes cuenta?{" "}
          <AuthLink href="/auth/login" label="Inicia sesion" />
        </FieldDescription>
      </div>
      <div className="w-full max-w-sm">
        <FieldGroup>
          <SignupForm />
          <FieldSeparator>O CONTINUA CON</FieldSeparator>
          <SocialSignInButtons />
        </FieldGroup>
      </div>
    </div>
  );
}
