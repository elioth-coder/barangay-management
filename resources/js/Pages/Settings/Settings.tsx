import InputLabel from '@/Components/InputLabel';
import { SiteHeader } from '@/Components/site-header';
import { Button } from '@/Components/ui/button';
import { Input } from '@/Components/ui/input';
import { Switch } from '@/Components/ui/switch';
import Authenticated from '@/Layouts/AuthenticatedLayout';
import { useEffect, useRef, useState } from 'react';
import { Head, router } from '@inertiajs/react';

// Props type (optional)
interface SettingsProps {
    settings?: {
        name: string;
        theme: 'light' | 'dark';
        logo_url?: string | null;
    } | null;
}

export default function Settings({ settings }: SettingsProps) {
    const [formData, setFormData] = useState({
        name: settings?.name || '',
        logo: null as File | null,
        theme: settings?.theme || 'light',
    });


    const [preview, setPreview] = useState<string | null>(settings?.logo_url || null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        if (settings?.logo_url) {
            setPreview(settings.logo_url);
        }
    }, [settings]);
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value, type, files } = e.target;

        if (type === 'file' && files) {
            const file = files[0];
            setFormData({ ...formData, logo: file });

            const reader = new FileReader();
            reader.onloadend = () => {
                setPreview(reader.result as string);
            };
            reader.readAsDataURL(file);
        } else {
            setFormData({ ...formData, [name]: value });
        }
    };

    const handleThemeToggle = (checked: boolean) => {
        setFormData({ ...formData, theme: checked ? 'dark' : 'light' });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        console.log(formData);

        const data = new FormData();
        data.append('name', formData.name);
        if (formData.logo) {
            data.append('logo', formData.logo);
        }
        data.append('theme', formData.theme);

        router.post(route('settings.update'), data, {
            forceFormData: true,
        });
    };

    const handleImageClick = () => {
        fileInputRef.current?.click();
    };

    
    return (
        <Authenticated>
            <Head title="Settings" />
            <SiteHeader title="Settings" />
            <form onSubmit={handleSubmit} className='p-6'>
                <h1 className='text-xl font-bold'>General Settings</h1>

                <div className='w-full border p-5 mt-3 rounded shadow-sm space-y-4'>
                    <InputLabel>
                        Barangay Name:
                        <Input
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            className='mt-1'
                        />
                    </InputLabel>

                    <h1 className='text-sm font-medium dark:text-zinc-300 text-zinc-600'>
                        Barangay Logo:
                        <div className="mt-2  flex items-center gap-4 ">
                            <button
                                type="button"
                                className="relative cursor-pointer"
                                onClick={handleImageClick}
                            >
                                <img
                                    src={preview || '/images/default-logo.png'}
                                    className="h-24 w-24 rounded-full object-cover border-2 border-gray-300 dark:border-slate-800 shadow"
                                />
                                <div className="absolute bottom-1 right-1 dark:bg-slate-950 bg-white border rounded-full p-1 shadow">
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        className="h-4 w-4 text-gray-600 dark:text-slate-800"
                                        viewBox="0 0 20 20"
                                        fill="currentColor"
                                    >
                                        <path d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V8.414a2 2 0 00-.586-1.414l-4.414-4.414A2 2 0 0012.586 2H4zm5 5a3 3 0 110 6 3 3 0 010-6z" />
                                    </svg>
                                </div>
                            </button>

                            <input
                                ref={fileInputRef}
                                type="file"
                                name="logo"
                                accept="image/*"
                                onChange={handleChange}
                                className="hidden"
                            />
                        </div>
                    </h1>

                    <div className="flex items-center gap-2 pt-2">
                        <span className='font-medium'>Dark Mode:</span>
                        <Switch
                            checked={formData.theme === 'dark'}
                            onCheckedChange={handleThemeToggle}
                        />
                        <span className="text-sm dark:text-zinc-300 text-gray-500">
                            {formData.theme === 'dark' ? 'Dark' : 'Light'}
                        </span>
                    </div>

                    <div className='flex justify-end pt-3'>
                        <Button type="submit">Save</Button>
                    </div>
                </div>
            </form>
        </Authenticated>
    );
}
