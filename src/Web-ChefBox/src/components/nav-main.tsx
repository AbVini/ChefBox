import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { useLocation, useNavigate } from "react-router";

export function NavMain({
  items,
  title,
}: {
  title: string;
  items: {
    title: string;
    img: string;
    url: string;
  }[];
}) {
  const location = useLocation();
  const navigate = useNavigate();

  return (
    <SidebarGroup>
      <SidebarGroupLabel>{title}</SidebarGroupLabel>

      <SidebarGroupContent className="flex flex-col gap-2">
        <SidebarMenu>
          {items.map((item) => (
            <SidebarMenuItem
              key={item.title}
              className="flex items-center gap-2"
            >
              <SidebarMenuButton
                tooltip={item.title}
                isActive={location.pathname === item.url}
                className="py-6 px-2 font-semibold text-lg"
                onClick={() => navigate(item.url)}
              >
                <img
                  src={
                    new URL(
                      item.img +
                        (location.pathname === item.url ? "-active" : "") +
                        ".png",
                      import.meta.url,
                    ).href
                  }
                  className="w-6 mr-2"
                />
                <span className="text-sm font-semibold">{item.title}</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  );
}

