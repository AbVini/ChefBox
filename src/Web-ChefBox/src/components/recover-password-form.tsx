import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { useForm } from "react-hook-form";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "./ui/form";

import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useNavigate } from "react-router";

const recoverPasswordSchema = z.object({
  email: z.string().email("E-mail inválido").min(1, "E-mail é obrigatório"),
});

type RecoverPasswordFormData = z.infer<typeof recoverPasswordSchema>;

export function RecoverPasswordForm({
  className,
  ...props
}: React.ComponentProps<"form">) {
  const [isFetching, setIsFetching] = useState(false);
  const [isEmailSent, setIsEmailSent] = useState(false);
  const navigate = useNavigate();

  const form = useForm<RecoverPasswordFormData>({
    resolver: zodResolver(recoverPasswordSchema),
    defaultValues: {
      email: "",
    },
  });

  const onSubmit = async (data: RecoverPasswordFormData) => {
    setIsFetching(true);

    // Simula o envio do e-mail
    await new Promise((resolve) => setTimeout(resolve, 1500));
    
    // Em um cenário real, aqui seria feita a chamada para a API
    console.log("E-mail de recuperação enviado para:", data.email);
    
    setIsEmailSent(true);
    setIsFetching(false);
  };

  if (isEmailSent) {
    return (
      <Card className="w-full">
        <CardHeader>
          <CardTitle>E-mail Enviado</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col gap-4">
            <p className="text-sm text-muted-foreground">
              Se o e-mail informado estiver cadastrado em nossa base, você receberá as instruções para redefinir sua senha.
            </p>
            <Button 
              variant="outline" 
              onClick={() => navigate("/login")}
              className="w-full"
            >
              Voltar para o login
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>
          <div className="flex items-center">
            Recuperar Senha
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
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className={cn("flex flex-col gap-6", className)}
            {...props}
          >
            <div className="text-sm text-muted-foreground">
              Informe seu e-mail cadastrado para receber as instruções de recuperação de senha.
            </div>

            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>E-mail</FormLabel>
                  <FormControl>
                    <Input placeholder="seu@email.com" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <Button type="submit" className="w-full" disabled={isFetching}>
              {isFetching ? "Enviando..." : "Enviar instruções"}
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
} 