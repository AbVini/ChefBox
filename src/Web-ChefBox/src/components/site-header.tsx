import { Separator } from "@/components/ui/separator";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { NavUser } from "./nav-user";
import { useLocation } from "react-router";
import pageData from "../assets/json/pageTitles.json";

export function SiteHeader() {
  const location = useLocation();

  const findMatchingPage = (pathname: string) => {
    const exactMatch = pageData.find((page) => page.path === pathname);
    if (exactMatch) return exactMatch;

    const pathSegments = pathname.split("/").filter(Boolean);

    for (const page of pageData) {
      const pagePathSegments = page.path.split("/").filter(Boolean);

      let isMatch = true;
      const commonLength = Math.min(
        pagePathSegments.length,
        pathSegments.length,
      );

      for (let i = 0; i < commonLength; i++) {
        if (pagePathSegments[i] !== pathSegments[i]) {
          isMatch = false;
          break;
        }
      }

      if (
        isMatch &&
        page.path.includes("/detalhes") &&
        pathSegments.length > pagePathSegments.length
      ) {
        return page;
      }
    }

    return {
      pageTitle: "Página",
      pageSubtitle: "Bem-vindo(a)!",
    };
  };

  const currentPage = findMatchingPage(location.pathname);

  const data = {
    user: {
      name: "Carlos Roberto",
      email: "car@linhos.com.br",
      avatar: "/avatars/shadcn.jpg",
    },
  };

  const pageSubtitle = currentPage.pageSubtitle.replace(
    "@user",
    data.user.name,
  );

  return (
    <header className="flex h-(--header-height) shrink-0 items-center gap-2 border-b transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-(--header-height)">
      <div className="flex w-full items-center gap-1 px-4 lg:gap-2 lg:px-6">
        <SidebarTrigger className="-ml-1" />

        <Separator
          orientation="vertical"
          className="mx-2 data-[orientation=vertical]:h-4"
        />

        <div className="py-2">
          <h1 className="text-4xl font-semibold text-[#434343]">
            {currentPage.pageTitle}
          </h1>
          <p className="text-[#999999]">{pageSubtitle}</p>
        </div>
        <div className="ml-auto flex items-center gap-2">
          <NavUser user={data.user} />
        </div>
      </div>
    </header>
  );
}

