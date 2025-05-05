import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { useNavigate } from "react-router";

export function RegisterForm({
  className,
  ...props
}: React.ComponentProps<"form">) {
  const navigate = useNavigate();

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>
          <div className="flex items-center">
            Criar nova conta
            <button
              onClick={() => navigate("/login")}
              className="ml-auto text-sm font-normal underline-offset-4 hover:underline"
            >
              ← Voltar para acesso
            </button>
          </div>
        </CardTitle>
      </CardHeader>

      <CardContent>
        <form className={cn("flex flex-col gap-6", className)} {...props}>
          <div className="grid gap-6">
            <div className="grid gap-3">
              <Label htmlFor="name">Nome completo</Label>
              <Input id="name" type="string" required />
            </div>

            <div className="grid gap-3">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="nome@exemplo.com"
                required
              />
            </div>

            <div className="grid gap-3">
              <Label htmlFor="confirmEmail">Confirmação de Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="nome@exemplo.com"
                required
              />
            </div>

            <div className="grid gap-3">
              <div className="flex items-center">
                <Label htmlFor="password">Senha</Label>
              </div>

              <Input id="password" type="password" required />
            </div>

            <div className="grid gap-3">
              <div className="flex items-center">
                <Label htmlFor="confirmPassword">Confirmar senha</Label>
              </div>

              <Input id="confirmPassword" type="confirmPassword" required />
            </div>

            <Button type="submit" className="w-full">
              Cadastrar
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
