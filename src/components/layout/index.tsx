import type { PropsWithChildren } from "react";
import { Breadcrumb } from "../breadcrumb";
import { AppSidebar } from "../sidebar";
import { SiteHeader } from "../header";
import {
  SidebarInset,
  SidebarProvider,
} from "@/components/ui/sidebar"

export const Layout: React.FC<PropsWithChildren> = ({ children }) => {
  return (
    <div className="layout min-h-screen bg-muted/40 font-sans antialiased">
      <SidebarProvider
        style={
          {
            "--sidebar-width": "16rem", // Customized width
            "--header-height": "4rem",
          } as React.CSSProperties
        }
      >
        <AppSidebar variant="inset" />
        <SidebarInset className="flex flex-col flex-1 overflow-hidden transition-all duration-300 ease-in-out">
          <SiteHeader />
          <main className="flex-1 overflow-y-auto w-full">
            <div className="mx-auto w-full max-w-7xl px-page-x py-6 animate-in fade-in-50 duration-500">
              {children}
            </div>
          </main>
        </SidebarInset>
      </SidebarProvider>
    </div>
  );
};
