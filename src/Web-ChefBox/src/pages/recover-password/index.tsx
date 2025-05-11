import { RecoverPasswordForm } from "@/components/recover-password-form";

export default function RecoverPassword() {
  return (
    <div className="grid min-h-svh lg:grid-cols-2 bg-[#f6f7f8]">
      <div className="flex flex-col gap-4 p-6 md:p-10">
        <div className="hidden lg:flex items-center h-full">
          <img
            src={new URL("../../assets/login-image.png", import.meta.url).href}
            alt="ChefBox"
          />
        </div>
      </div>

      <div className="flex flex-col gap-4 flex-1 items-center justify-center">
        <img
          src={new URL("../../assets/chefbox-logo.png", import.meta.url).href}
          className="h-14"
        />
        <div className="w-full max-w-sm">
          <RecoverPasswordForm />
        </div>
      </div>
    </div>
  );
} 