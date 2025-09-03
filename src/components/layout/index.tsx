import type { PropsWithChildren } from "react";
import { Breadcrumb } from "../breadcrumb";
// import { Menu } from "../menu";
import { AppSidebar } from "../sidebar";
// import { ChartAreaInteractive } from "@/components/chart-area-interactive"
// import { DataTable } from "@/components/data-table"
// import { SectionCards } from "@/components/section-cards"
import { SiteHeader } from "../header";
import {
  SidebarInset,
  SidebarProvider,
} from "@/components/ui/sidebar"

export const Layout: React.FC<PropsWithChildren> = ({ children }) => {
  return (
    <div className="layout">
      <SidebarProvider
        style={
          {
            "--sidebar-width": "calc(var(--spacing) * 72)",
            "--header-height": "calc(var(--spacing) * 12)",
          } as React.CSSProperties
        }
      >
        <AppSidebar variant="inset" />
        <SidebarInset>
          <SiteHeader />
          <div className="flex flex-1 flex-col">
            <div className="@container/main flex flex-1 flex-col gap-2">
              <div className="flex flex-col gap-4 p-8 md:gap-2 md:py-6 lg:px-10">
                <Breadcrumb />
                <div>{children}</div>
              </div>
            </div>
          </div>
        </SidebarInset>
      </SidebarProvider>
    </div>

    // <div className="layout">
    //   <Menu />
    //   <div className="content">
    //     <Breadcrumb />
    //     <div>{children}</div>
    //   </div>
    // </div>
  );
};
