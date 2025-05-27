import { useNavigate } from "react-router";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useSidebar } from "@/components/ui/sidebar";
import { useNotifications } from "@/context/NotificationContext";
import { useAuthContext } from "@/context/AuthContext";
import { Image } from "@/components/ui/image";
import { Images } from "@/assets/index";

export function NavUser({
  user,
}: {
  user: {
    name: string;
    email: string;
    avatar: string;
  };
}) {
  const { logout } = useAuthContext();
  const { isMobile } = useSidebar();
  const { unreadCount } = useNotifications();
  const navigate = useNavigate();

  const initials = user.name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  return (
    <div className="flex items-center gap-4">
      <div
        className="relative flex items-center justify-center w-14 h-14 rounded-full bg-[#DD2628] cursor-pointer"
        onClick={() => navigate("/notificacoes")}
      >
        <Image src={Images.notificacoesWhite} alt="Notificações" className="w-7 h-7" />
        {unreadCount > 0 && (
          <div className="absolute -top-1 -right-1 rounded-full bg-[#FBB040] text-white text-sm w-7 h-7 flex items-center justify-center font-bold">
            {unreadCount > 99 ? "99+" : unreadCount}
          </div>
        )}
      </div>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <div className="flex items-center justify-center w-14 h-14 rounded-full bg-[#444] cursor-pointer">
            <span className="text-white text-2xl font-bold select-none">
              {initials}
            </span>
          </div>
        </DropdownMenuTrigger>
        <DropdownMenuContent
          className="w-(--radix-dropdown-menu-trigger-width) min-w-56 rounded-lg"
          side={isMobile ? "bottom" : "right"}
          align="start"
          sideOffset={12}
        >
          <DropdownMenuLabel className="p-0 font-normal">
            <div className="flex items-center gap-2 px-1 py-1.5 text-left text-sm">
              <Avatar className="h-8 w-8 rounded-lg">
                <AvatarFallback className="rounded-lg">
                  {initials}
                </AvatarFallback>
              </Avatar>
              <div className="grid flex-1 text-left text-sm leading-tight">
                <span className="truncate font-medium">{user.name}</span>
                <span className="text-muted-foreground truncate text-xs">
                  {user.email}
                </span>
              </div>
            </div>
          </DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem onClick={logout}>Sair</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
