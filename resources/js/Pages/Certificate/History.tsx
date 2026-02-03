import Pagination from '@/Components/Pagination'
import { SearchInput } from '@/Components/ui/search-input'
import {
    Table,
    TableBody,
    TableCaption,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/Components/ui/table"
import { formatDateToReadable } from '@/lib/utils'
import { router } from '@inertiajs/react'
import { X } from 'lucide-react'
import { JSXElementConstructor, Key, ReactElement, ReactNode, ReactPortal, useState } from 'react'

export default function History({ history }: any) {

    const [searchHistory, setSearch] = useState('');
    const handleSearch = () => {
        router.get('certificates', { searchHistory }, {
            preserveState: true,
            preserveScroll: true,
            only: ['history']
        });
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') {
            handleSearch();
        }
    };

    const handleClear = () => {
        setSearch('');
        const searchHistory = '';
        router.get('certificates', { searchHistory }, {
            preserveState: true,
            preserveScroll: true,
            only: ['history']
        });

        ;
    };
    return (
        <div className='w-full'>
            <div className="flex w-3/6 ">
                <SearchInput
                    placeholder="Search..."
                    onKeyDown={handleKeyDown}
                    value={searchHistory}
                    onChange={(e) => setSearch(e.target.value)}

                />
                {searchHistory &&
                    <button
                        onClick={handleClear}
                        className="p-2 ml-2 bg-zinc-200 rounded px-3"
                    >
                        <X className='size-4' />
                    </button>}
            </div>
            <Table className='border mt-2 dark:text-zinc-300 text-zinc-600'>
                {history.data.length == 0 ? <TableCaption>No record.</TableCaption> : <></>}
                <TableHeader>
                    <TableRow>
                        <TableHead>Name</TableHead>
                        <TableHead>Certificate Requested</TableHead>
                        <TableHead>Purpose</TableHead>
                        <TableHead>Quantity</TableHead>
                        <TableHead>Issued at</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {history.data.map((item: { resident: { first_name: string | number | boolean | ReactElement<any, string | JSXElementConstructor<any>> | Iterable<ReactNode> | ReactPortal | null | undefined; middle_name: string | number | boolean | ReactElement<any, string | JSXElementConstructor<any>> | Iterable<ReactNode> | ReactPortal | null | undefined; last_name: string | number | boolean | ReactElement<any, string | JSXElementConstructor<any>> | Iterable<ReactNode> | ReactPortal | null | undefined }; certificate_name: string | number | boolean | ReactElement<any, string | JSXElementConstructor<any>> | Iterable<ReactNode> | ReactPortal | null | undefined; purpose: string | number | boolean | ReactElement<any, string | JSXElementConstructor<any>> | Iterable<ReactNode> | ReactPortal | null | undefined; quantity: string | number | boolean | ReactElement<any, string | JSXElementConstructor<any>> | Iterable<ReactNode> | ReactPortal | null | undefined; created_at: string }, index: Key | null | undefined) => (
                        <TableRow key={index}>
                            <TableCell className="font-medium">{item.resident.first_name} {item.resident?.middle_name} {item.resident.last_name}</TableCell>
                            <TableCell>{item.certificate_name}</TableCell>
                            <TableCell>{item.purpose}</TableCell>
                            <TableCell>{item.quantity}</TableCell>
                            <TableCell>{formatDateToReadable(item.created_at)}</TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
            <Pagination meta={history} />
        </div>
    )
}
