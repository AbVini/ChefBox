import * as React from "react";

import { NavMain } from "@/components/nav-main";
// import { NavUser } from "@/components/nav-user";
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
      img: "../public/dashboard",
    },
    {
      title: "Pedidos",
      url: "/pedidos",
      img: "../public/pedidos",
    },
    {
      title: "Pratos",
      url: "/pratos",
      img: "../public/pratos",
    },
    {
      title: "Ofertas",
      url: "/ofertas",
      img: "../public/ofertas",
    },
    {
      title: "Pagamento",
      url: "/pagamento",
      img: "../public/cronograma",
    },
    {
      title: "Avaliações",
      url: "/avaliacoes",
      img: "../public/avaliacoes",
    },
  ],

  otherNav: [
    {
      title: "Notificações",
      url: "/notificacoes",
      img: "../public/notificacoes",
    },
    {
      title: "Perfil",
      url: "/perfil",
      img: "../public/perfil",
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
                new URL("../public/chefbox-logo.png", import.meta.url).href
              }
              className="h-14"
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
