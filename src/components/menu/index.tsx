"use client"
import { useLogout, useMenu, useTranslate, useTranslation } from "@refinedev/core";
import { NavLink } from "react-router";
import { IconCirclePlusFilled, IconMail, type Icon } from "@tabler/icons-react"

import { Button } from "@/components/ui/button"
import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"

// export const Menu = () => {
//   const { mutate: logout } = useLogout();
//   const { menuItems } = useMenu();
//   const { translate } = useTranslation();

//   return (
//     <nav className="menu">
//       <ul>
//         {menuItems.map((item) => (
//           <li key={item.key}>
//             <NavLink to={item.route ?? "/"}>{item.label}</NavLink>
//           </li>
//         ))}
//       </ul>
//       <button onClick={() => logout()}>Logout</button>
//     </nav>
//   );
// };
export const NavMain = () => {
  // const { mutate: logout } = useLogout();
  const { menuItems, selectedKey } = useMenu();
  const { translate } = useTranslation();
  return (
    <SidebarGroup>
      <SidebarGroupContent className="flex flex-col gap-2">
        {/* <SidebarMenu>
          <SidebarMenuItem className="flex items-center gap-2">
            <SidebarMenuButton
              tooltip="Quick Create"
              className="bg-primary text-primary-foreground hover:bg-primary/90 hover:text-primary-foreground active:bg-primary/90 active:text-primary-foreground min-w-8 duration-200 ease-linear"
            >
              <IconCirclePlusFilled />
              <span>Quick Create</span>
            </SidebarMenuButton>
            <Button
              size="icon"
              className="size-8 group-data-[collapsible=icon]:opacity-0"
              variant="outline"
            >
              <IconMail />
              <span className="sr-only">Inbox</span>
            </Button>
          </SidebarMenuItem>
        </SidebarMenu> */}
        <SidebarMenu>
          {menuItems.map((item) => {
            const isActive = item.key === selectedKey;
            return (
              <SidebarMenuItem key={item.key}>
                <SidebarMenuButton
                  asChild
                  tooltip={item.label}
                  isActive={isActive}
                  className={`
                    transition-all duration-200 ease-in-out h-10
                    ${isActive
                      ? "bg-indigo-600 text-white shadow-md hover:bg-indigo-500 hover:text-white font-medium"
                      : "text-slate-400 hover:text-slate-100 hover:bg-white/5"
                    }
                  `}
                >
                  <NavLink to={item.route ?? "/"}>
                    {item.icon ?? null}
                    <span>{item.label}</span>
                  </NavLink>
                </SidebarMenuButton>
              </SidebarMenuItem>
            );
          })}
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  )
};
