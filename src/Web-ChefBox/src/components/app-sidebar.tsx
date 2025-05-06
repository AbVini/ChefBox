import * as React from "react";

import { NavMain } from "@/components/nav-main";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
} from "@/components/ui/sidebar";

const data = {
  navMain: [
    {
      title: "Dashboard",
      url: "/",
      img: "../assets/dashboard",
    },
    {
      title: "Pedidos",
      url: "/pedidos",
      img: "../assets/pedidos",
    },
    {
      title: "Pratos",
      url: "/pratos",
      img: "../assets/pratos",
    },
    {
      title: "Cronograma",
      url: "/avaliacoes",
      img: "../assets/cronograma",
    },
    {
      title: "Ofertas",
      url: "/ofertas",
      img: "../assets/ofertas",
    },
    {
      title: "Pagamento",
      url: "/pagamento",
      img: "../assets/cronograma",
    },
    {
      title: "Avaliações",
      url: "/avaliacoes",
      img: "../assets/avaliacoes",
    },
  ],

  otherNav: [
    {
      title: "Notificações",
      url: "/notificacoes",
      img: "../assets/notificacoes",
    },
    {
      title: "Perfil",
      url: "/perfil",
      img: "../assets/perfil",
    },
  ],
};

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar collapsible="offcanvas" {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <img
              src={
                new URL("../assets/chefbox-logo.png", import.meta.url).href
              }
              className="h-14 ml-4"
            />

          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      <SidebarContent>
        <NavMain items={data.navMain} title="Principal" />
        <NavMain items={data.otherNav} title="Outros" />
      </SidebarContent>

      <SidebarFooter>
      </SidebarFooter>
    </Sidebar>
  );
}
