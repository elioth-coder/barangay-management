import { PageProps } from '@/types';
import { Head, Link } from '@inertiajs/react';

export default function Welcome({
    auth,
    laravelVersion,
    phpVersion,
}: PageProps<{ laravelVersion: string; phpVersion: string }>) {


    return (
        <>
            <Head title="Home Page" />
            <div
                className="min-h-screen bg-cover bg-center text-black/50 dark:text-white/50"
                style={{ backgroundImage: `url('/icons/bg.jpg')` }}
            >
                {/* Content here */}
                <div className="flex items-center justify-center h-screen">
                    <div className='w-4/6 text-center text-zinc-200'>
                        <h1 className="text-4xl font-bold">Barangay Management Made Easy</h1>
                        <p className='text-sm mt-1'>A smart way to manage residents, issue certificates, and streamline your barangay operations — all in one place.</p>
                        <div className='flex justify-center mt-4'>
                            <Link href="/login" className='px-4 py-2 rounded hover:scale-95 transition-transform bg-blue-700'>Get Started</Link>
                        </div>
                    </div>

                </div>
            </div>
        </>
    );
}
