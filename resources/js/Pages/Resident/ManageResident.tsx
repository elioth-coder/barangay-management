import { SiteHeader } from '@/Components/site-header'
import { SearchInput } from '@/Components/ui/search-input'
import Authenticated from '@/Layouts/AuthenticatedLayout'
import {
    Table,
    TableBody,
    TableCaption,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/Components/ui/table"
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
} from "@/Components/ui/alert-dialog"
import { Badge } from "@/Components/ui/badge"
import { Button } from '@/Components/ui/button'
import { BadgeCheckIcon, PenLine, Plus, Trash, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import ApplicationForm from './ApplicationForm'
import { Resident, ResidentProps } from '@/types/resident'
import { calculateAge, stringToColor } from '@/lib/utils'
import Pagination from '@/Components/Pagination'
import axios from 'axios'
import { Head, router } from '@inertiajs/react'
import { FormState } from '@/types/resident'

export default function ManageResident(props: ResidentProps) {
    const { residentData } = props;
    const { barangayName } = props;
    const [content, setContent] = useState<string>('main');
    const [toEdit, setToEdit] = useState<Resident>();
    const [search, setSearch] = useState<string>(props.search || '');

    const handleSearch = () => {
        router.get('residents', { search }, {
            preserveState: true,
            preserveScroll: true,
            only: ['residentData']
        });
    };

    const handleDelete = async (id: number | string | null) => {
        try {
            await axios.delete(`/residents/${id}`);
            router.reload({
                only: ['residentData']
            }); // Refresh data
        } catch (error) {
        }
    };


    useEffect(() => {
        const createFlag = localStorage.getItem('create');
        if (createFlag === 'true') {
            setContent('register');
            localStorage.removeItem('create');
        }
    }, []);


    if (content == 'main') {
        return (
            <Authenticated>
                <Head title="Manage Resident" />
                <SiteHeader title="Manage Resident" />
                <div className='w-full p-3'>
                    <div className='w-full flex justify-between'>
                        <div className='w-4/6 flex items-end gap-x-1'>
                            <SearchInput
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                                placeholder='Search..'

                            />
                            {search != '' ? <Button variant="ghost" onClick={() => {
                                setSearch('');
                                router.get('residents', {}, {
                                    preserveState: true,
                                    preserveScroll: true,
                                    only: ['residentData']
                                });
                            }}>
                                Clear
                            </Button> : <></>}
                        </div>


                        <div className='w-full flex items-center justify-end gap-x-1'>
                            <Button onClick={() => setContent('register')} className='text-xs'><Plus />New Resident</Button>
                        </div>
                    </div>

                    <Table className='mt-1 border text-xs'>
                        {residentData.data.length == 0 ? <TableCaption>No record.</TableCaption> : <></>}
                        <TableHeader>
                            <TableRow>
                                <TableHead>NAME</TableHead>
                                <TableHead>CONTACT</TableHead>
                                <TableHead>ADDRESS</TableHead>
                                <TableHead>RELIGION</TableHead>
                                <TableHead>CIVIL STATUS</TableHead>
                                <TableHead>EMPLOYMENT STATUS</TableHead>
                                <TableHead></TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {residentData.data.map((item, index) => (
                                <TableRow key={index}>
                                    <TableCell className="font-medium">
                                        <div className='flex items-center gap-x-2'>

                                            {item.image === "" || item.image === null ? (
                                                <div
                                                    className={`size-9 flex items-center justify-center rounded-full font-bold text-white`}
                                                    style={{
                                                        backgroundColor: stringToColor(item.first_name || 'A'),
                                                    }}
                                                >
                                                    {item.first_name?.charAt(0).toUpperCase()}
                                                </div>
                                            ) : (
                                                <img
                                                    src={`/storage/${item.image}`}
                                                    alt={item.last_name}
                                                    className='size-9 rounded-full border'
                                                />
                                            )}
                                            <div>
                                                <h1 className='leading-tight'>{item.first_name} {item.middle_name} {item.last_name}</h1>
                                                <p className='text-[10px] leading-tight'>{item.sex} - {calculateAge(item.birthdate)} years old</p>
                                            </div>
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <h1 className='leading-tight'>{item.email}</h1>
                                        <p className='text-xs leading-tight'>{item.contact_number}</p>
                                    </TableCell>
                                    <TableCell>{item.present_address}</TableCell>
                                    <TableCell>{item.religion}</TableCell>
                                    <TableCell>
                                        <h1 className='leading-tight'>{item.civil_status}</h1>
                                    </TableCell>
                                    <TableCell>
                                        {item.employment_status == 'Employed' || item.employment_status == 'Self-Employed' ?
                                            <Badge
                                                variant="secondary"
                                                className="bg-green-500 text-[10px]  text-white dark:bg-green-600"
                                            >
                                                <BadgeCheckIcon className='size-4' />
                                                {item.employment_status}
                                            </Badge> :
                                            <Badge
                                                variant="secondary"
                                                className="bg-red-500 text-[10px]  text-white dark:bg-blue-600"
                                            >
                                                <BadgeCheckIcon className='size-4' />
                                                Unemployed
                                            </Badge>}
                                    </TableCell>
                                    <TableCell className="text-right">
                                        <div className='flex items-center justify-end'>
                                            <button onClick={() => { setToEdit(item); setContent("editDetails") }} className='hover:bg-zinc-200 p-2 rounded-md'>
                                                <PenLine className='size-4' />
                                            </button>
                                            <AlertDialog>
                                                <AlertDialogTrigger asChild>
                                                    <button className='hover:bg-zinc-200 p-2 rounded-md'>
                                                        <Trash className='size-4' />
                                                    </button>
                                                </AlertDialogTrigger>
                                                <AlertDialogContent>
                                                    <AlertDialogHeader>
                                                        <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                                                        <AlertDialogDescription>
                                                            This action will permanently delete the resident’s record. This cannot be undone.
                                                        </AlertDialogDescription>
                                                    </AlertDialogHeader>
                                                    <AlertDialogFooter>
                                                        <AlertDialogAction onClick={() => handleDelete(item.id)}>
                                                            Delete
                                                        </AlertDialogAction>
                                                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                                                    </AlertDialogFooter>
                                                </AlertDialogContent>
                                            </AlertDialog>
                                        </div>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                    <Pagination meta={residentData} />
                </div>
            </Authenticated>
        )
    }

    if (content == 'register') {
        return (
            <div className='w-full h-screen pt-[3rem] pb-[10rem] overflow-y-auto flex justify-center bg-zinc-800'>
                <div className='w-4/6  pb-[10rem] '>
                    <div className='w-full flex justify-between items-end pb-1'>
                        <h1 className='text-white font-medium text-xl'>REGISTRATION</h1>
                        <Button onClick={() => setContent('main')}><X /></Button>
                    </div>
                    <ApplicationForm setContent={setContent} barangayName={barangayName} />
                </div>
            </div>
        )
    }

    if (content == 'editDetails') {
        return (
            <div className='w-full h-screen pt-[3rem] pb-[10rem] overflow-y-auto flex justify-center bg-zinc-800'>
                <div className='w-4/6  pb-[10rem] '>
                    <div className='w-full flex justify-between items-end pb-1'>
                        <h1 className='text-white font-medium text-xl'>EDIT INFORMATION</h1>
                        <Button onClick={() => setContent('main')}><X /></Button>
                    </div>
                    <ApplicationForm setContent={setContent} barangayName={barangayName}
                        // toEdit={toEdit}
                        toEdit={toEdit ? residentToFormState(toEdit) : null}
                        isNew={true} />
                </div>

            </div>
        )
    }

    function residentToFormState(resident: Resident): FormState {
        return {
            ...resident,
            middle_name: resident.middle_name ?? undefined,
            religion: resident.religion ?? undefined,
            suffix: resident.suffix ?? undefined,
            occupation: resident.occupation ?? undefined,
            monthly_salary: resident.monthly_salary ?? undefined,
            email: resident.email ?? undefined,
            image: resident.image ?? undefined,
        };
    }

}

