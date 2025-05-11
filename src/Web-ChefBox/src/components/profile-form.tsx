import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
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
import { useAuthContext } from "@/context/AuthContext";

const profileSchema = z.object({
  name: z.string().min(1, "Nome do restaurante é obrigatório"),
  email: z.string().email("E-mail inválido").min(1, "E-mail é obrigatório"),
  about: z.string().optional(),
  address: z.string().optional(),
});

type ProfileFormData = z.infer<typeof profileSchema>;

export function ProfileForm({
  className,
  ...props
}: React.ComponentProps<"form">) {
  const { user, updateUser } = useAuthContext();
  const [isFetching, setIsFetching] = useState(false);

  const form = useForm<ProfileFormData>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      name: user.nome || "",
      email: user.email || "",
      about: user.about || "",
      address: user.address || "",
    },
  });

  const onSubmit = async (data: ProfileFormData) => {
    setIsFetching(true);

    if (updateUser) {
      await updateUser(data, user.id);
    }

    setIsFetching(false);
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>Atualizar Perfil do Restaurante</CardTitle>
      </CardHeader>

      <CardContent>
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className={cn("flex flex-col gap-6", className)}
            {...props}
          >
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Nome do Restaurante</FormLabel>
                  <FormControl>
                    <Input placeholder="Nome do seu restaurante" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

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

            <FormField
              control={form.control}
              name="about"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Sobre o Restaurante</FormLabel>
                  <FormControl>
                    <Textarea 
                      placeholder="Conte um pouco sobre seu restaurante, especialidades, história..." 
                      className="min-h-[100px]"
                      {...field} 
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="address"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Endereço do Restaurante</FormLabel>
                  <FormControl>
                    <Input placeholder="Endereço completo do restaurante" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <Button type="submit" className="w-full" disabled={isFetching}>
              Atualizar Perfil
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
} 