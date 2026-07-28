import { Suspense } from "react";
import { LoginForm } from "./login-form";
import {
  FieldDescription,
  FieldGroup,
  FieldSeparator,
} from "@/components/ui/field";
import HeaderText from "../components/header-text";
import SocialSignInButtons from "../components/social-sign-in-buttons";
import { AuthLink } from "../components/auth-link";
import AuthErrorNotifier from "../components/auth-error-notifier";

export default function LoginPage() {
  return (
    <div className="flex min-h-svh flex-col items-center justify-center gap-6 bg-background p-6 md:p-10">
      {/* Lee ?error= en la URL y muestra el toast correspondiente */}
      <Suspense>
        <AuthErrorNotifier />
      </Suspense>
      <div className="flex flex-col items-center gap-2 text-center">
        <HeaderText
          title="Iniciar Sesion"
          description="Introduce tu email y contraseña para acceder."
        />
        <FieldDescription>
          ¿No tienes cuenta? <AuthLink href="/auth/signup" label="Registrate" />
        </FieldDescription>
      </div>
      <div className="w-full max-w-sm">
        <FieldGroup>
          <LoginForm />
          <FieldSeparator>O CONTINUA CON</FieldSeparator>
          <SocialSignInButtons />
        </FieldGroup>
      </div>
    </div>
  );
}
