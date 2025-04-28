import * as React from "react"
import {
  IconSoup,
  IconHome,
  IconDatabase,
  IconCirclePercentage,
  IconChefHat,
  IconShoppingCart,
  IconReport,
  IconCoin,
  IconStar,
} from "@tabler/icons-react"

import { NavMain } from "@/components/nav-main"
import { NavUser } from "@/components/nav-user"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"

const data = {
  user: {
    name: "shadcn",
    email: "m@example.com",
    avatar: "/avatars/shadcn.jpg",
  },

  navMain: [
    {
      title: "Dashboard",
      url: "#",
      icon: IconHome,
    },
    {
      title: "Pedidos",
      url: "#",
      icon: IconShoppingCart,
    },
    {
      title: "Pratos",
      url: "#",
      icon: IconSoup,
    },
    {
      title: "Ofertas",
      url: "#",
      icon: IconCirclePercentage,
    },
    {
      title: "Pagamento",
      url: "#",
      icon: IconCoin,
    },
    {
      title: "Avaliações",
      url: "#",
      icon: IconStar,
    },
  ],

  otherNav: [
    {
      title: "Notificações",
      url: "#",
      icon: IconDatabase,
    },
    {
      title: "Perfil",
      url: "#",
      icon: IconReport,
    },
  ],
}

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar collapsible="offcanvas" {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              className="data-[slot=sidebar-menu-button]:!p-1.5"
            >
              <a href="#">
                <IconChefHat className="!size-5" />
                <span className="text-base font-semibold">ChefBox</span>
              </a>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      <SidebarContent>
        <NavMain items={data.navMain} title="Principal" />    
        <NavMain items={data.otherNav} title="Outros" />
      </SidebarContent>

      <SidebarFooter>
        <NavUser user={data.user} />
      </SidebarFooter>
    </Sidebar>
  )
}
