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
import { Images } from "@/assets/index";

const data = {
  navMain: [
    {
      title: "Dashboard",
      url: "/",
      img: "dashboard",
    },
    {
      title: "Pedidos",
      url: "/pedidos",
      img: "pedidos",
    },
    {
      title: "Pratos",
      url: "/pratos",
      img: "pratos",
    },
    {
      title: "Cronograma",
      url: "/cronograma",
      img: "cronograma",
    },
    {
      title: "Ofertas",
      url: "/ofertas",
      img: "ofertas",
    },
    {
      title: "Pagamento",
      url: "/pagamento",
      img: "pagamento",
    },
    {
      title: "Avaliações",
      url: "/avaliacoes",
      img: "avaliacoes",
    },
  ],

  otherNav: [
    {
      title: "Notificações",
      url: "/notificacoes",
      img: "notificacoes",
    },
    {
      title: "Perfil",
      url: "/perfil",
      img: "perfil",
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
              src={Images.chefboxLogo}
              className="h-13 mt-3 ml-8"
              alt="ChefBox Logo"
            />
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      <SidebarContent>
        <NavMain items={data.navMain} title="Principal" />
        <NavMain items={data.otherNav} title="Outros" />
      </SidebarContent>

      <SidebarFooter></SidebarFooter>
    </Sidebar>
  );
}
