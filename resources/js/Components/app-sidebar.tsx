import * as React from "react"
import {
  FileBadge,
  HelpCircleIcon,
  LayoutDashboardIcon,
  ListIcon,
  SettingsIcon,
} from "lucide-react"

import { NavMain } from "@/Components/nav-main"
import { NavSecondary } from "@/Components/nav-secondary"
import { NavUser } from "@/Components/nav-user"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/Components/ui/sidebar"
import { User } from "@/types/user"

const data = {
  user: {
    name: "shadcn",
    email: "m@example.com",
    avatar: "/avatars/shadcn.jpg",
  },
  navMain: [
    {
      title: "Dashboard",
      url: "dashboard",
      icon: LayoutDashboardIcon,
    },
    {
      title: "Manage Resident",
      url: "residents.index",
      icon: ListIcon,
    },
    {
      title: "Manage Certificate",
      url: "certificates.index",
      icon: FileBadge,
    },
  ],

  navSecondary: [
    {
      title: "Settings",
      url: "settings.index",
      icon: SettingsIcon,
    },
    {
      title: "Get Help",
      url: "help",
      icon: HelpCircleIcon,
    },
  ],
}


interface AppSideBarProps extends React.ComponentProps<typeof Sidebar> {
  user: User,
  setting: any
}
export function AppSidebar({ setting, user, ...props }: AppSideBarProps) {
  return (
    <Sidebar collapsible="offcanvas" {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              className="data-[slot=sidebar-menu-button]:!p-1.5"
            >
              <a href="/dashboard">
                <img
                  src={setting?.logo ? `/storage/${setting?.logo}` : "/icons/concepcion.png"}
                  className="size-6"
                />
                <span className="text-base font-semibold">{setting?.name} BMS</span>
              </a>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={data.navMain} />
        <NavSecondary items={data.navSecondary} className="mt-auto" />
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={user} />
      </SidebarFooter>
    </Sidebar>
  )
}
