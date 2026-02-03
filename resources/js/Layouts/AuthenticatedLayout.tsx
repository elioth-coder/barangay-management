import { AppSidebar } from '@/Components/app-sidebar';
import { SidebarInset, SidebarProvider } from '@/Components/ui/sidebar';
import { usePage } from '@inertiajs/react';
import { PropsWithChildren, ReactNode, useEffect } from 'react';
import type { PageProps as InertiaPageProps } from '@inertiajs/core';

interface User {
  id: number;
  name: string;
  email: string;
}

interface SettingsTheme {
  theme?: string | { theme: string };
}

interface CustomPageProps extends InertiaPageProps {
  auth: {
    user: User;
  };
  settings?: SettingsTheme;
}

export default function Authenticated({
  header,
  children,
}: PropsWithChildren<{ header?: ReactNode }>) {
  const { props } = usePage<CustomPageProps>();
  const user = props.auth.user;
  const settings = props.settings;

  const theme =
    typeof settings?.theme === 'string'
      ? settings.theme
      : settings?.theme?.theme;

  const setting = typeof settings?.theme === 'object' ? settings.theme : {};

  useEffect(() => {
    const root = window.document.documentElement;

    if (theme === 'dark') {
      root.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [theme]);

  return (
    <div className="min-h-screen dark:bg-black dark:text-zinc-100 bg-gray-100">
      <SidebarProvider>
        <AppSidebar variant="inset" user={user} setting={setting} />
        <SidebarInset>
          <main className="w-full">{children}</main>
        </SidebarInset>
      </SidebarProvider>
    </div>
  );
}
