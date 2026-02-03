import { Link } from '@inertiajs/react';
import { PropsWithChildren } from 'react';
import { usePage } from '@inertiajs/react';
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

export default function Guest({ children }: PropsWithChildren) {
  const { props } = usePage<CustomPageProps>();
  const settings = props.settings;
  const setting: any = typeof settings?.theme === 'object' ? settings.theme : {};

    return (
        <div className="flex min-h-screen flex-col items-center  pt-6 sm:justify-center sm:pt-0">
            <div>
                <Link href="/">
                <img
                  src={setting?.logo ? `/storage/${setting?.logo}` : "/icons/concepcion.png"}
                  className="size-40"
                />
                </Link>
            </div>

            <div className="mt-6 w-full overflow-hidden dark:bg-slate-950 dark:text-white bg-white px-6 py-4 shadow-md sm:max-w-md sm:rounded-lg">
                {children}
            </div>
        </div>
    );
}
