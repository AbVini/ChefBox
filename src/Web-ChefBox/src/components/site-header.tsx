import { Separator } from "@/components/ui/separator";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { NavUser } from "./nav-user";

export function SiteHeader() {
  const data = {
    user: {
      name: "Carlos Roberto",
      email: "car@linhos.com.br",
      avatar: "/avatars/shadcn.jpg",
    },
  };

  return (
    <header className="flex h-(--header-height) shrink-0 items-center gap-2 border-b transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-(--header-height)">
      <div className="flex w-full items-center gap-1 px-4 lg:gap-2 lg:px-6">
        <SidebarTrigger className="-ml-1" />

        <Separator
          orientation="vertical"
          className="mx-2 data-[orientation=vertical]:h-4"
        />

        <div className="py-2">
          <h1 className="text-4xl font-semibold text-[#434343]">Dashboard</h1>
          <p className="text-[#999999]">Olá Thiago, bem-vindo(a) de volta! </p>
        </div>
        <div className="ml-auto flex items-center gap-2">
          <NavUser user={data.user} />
        </div>
      </div>
    </header>
  );
}
