import { SiteHeader } from '@/Components/site-header'
import { Button } from '@/Components/ui/button'
import { SearchInput } from '@/Components/ui/search-input'
import Authenticated from '@/Layouts/AuthenticatedLayout'
import { ChevronLeft, Upload, X } from 'lucide-react'
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/Components/ui/select"
import { Label } from '@/Components/ui/label'
import {
    Table,
    TableBody,
    TableCaption,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/Components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/Components/ui/tabs"
import { Input } from '@/Components/ui/input'
import { ResidentProps } from '@/types/resident'
import { calculateAge, stringToColor } from '@/lib/utils'
import Pagination from '@/Components/Pagination'
import { Head, Link, router } from '@inertiajs/react'
import { FormEvent, useEffect, useState } from 'react'
import CertificateConfiguration from './CertificateConfiguration'
import axios from 'axios'
import History from './History'
import InputLabel from '@/Components/InputLabel'

interface Certificate {
    id: number | string;
    name: string;
    file: string | File;
}

export default function ManageCertificate(props: ResidentProps) {
    const { residentData } = props;
    const { certification } = props;
    const { history } = props;
    const { purpose } = props;
    const { certificateList } = props;

    const [search, setSearch] = useState<string>(props.search || '');
    const [content, setContent] = useState<string>('main');
    const [certificates, setCertificates] = useState<Certificate[]>([]);
    const [loading, setLoading] = useState<boolean>(false);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const res = await axios.get('/certificates/api/certificate-list');
                setCertificates(res.data);
            } catch (error) {
            }
        }
        fetchData();
    }, [])

    const handleSearch = () => {
        router.get('certificates', { search }, {
            preserveState: true,
            preserveScroll: true,
            only: ['residentData']
        });
    };

    const [certificateForm, setCertificateForm] = useState<any>({
        certificate_name: '',
        specify: '',
        file: null,
    });

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setCertificateForm((prev: any) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSelectChange = (name: string, value: string) => {
        setCertificateForm((prev: any) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const selectedFile = e.target.files?.[0];
        if (selectedFile) {
            setCertificateForm((prev: any) => ({
                ...prev,
                file: selectedFile,
            }));
        }
    };


    const [name, setName] = useState('');


    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();

        if (!certificateForm.certificate_name || !certificateForm.file) {
            if (certificateForm.certificate_name == 'Others') {
                return alert('Please fill in all required fields')
            }
            alert('Please fill in all required fields.');
            return;
        }

        console.log(certificateForm);


        const data = new FormData();
        data.append('name', certificateForm.certificate_name);
        data.append('file', certificateForm.file);
        data.append('specify', certificateForm.specify);

        try {
            setLoading(true);
            const res = await axios.post('/certificates/', data, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
            });
            setCertificates([...certificates, res.data.data]);
            alert('Template uploaded successfully!');
            router.reload({
                only: ['certificateList','certification']
            });
            setCertificateForm({
                certificate_name: '',
                file: null,
                specify: ''
            })
        } catch (error) {
            console.log(error);

            alert('Error uploading the template.');
        } finally {
            setLoading(false);
        }
    };


    function handleRowClick(resident: any) {
        setFormData((prev) => ({
            ...prev,
            resident_id: resident.id
        }));
    }

    const [formData, setFormData] = useState({
        certificate_id: '',
        certificate_name: '',
        purpose: '',
        quantity: '',
        specify: '',
        resident_id: ''
    });

    const handleChange = (field: string, value: string) => {
        setFormData((prev) => ({
            ...prev,
            [field]: value
        }))
    }

    const generateCert = async () => {

        if (formData.resident_id == '' || formData.resident_id == null
            || formData.certificate_id == "" || formData.quantity == ""
            || formData.purpose == ""
        ) {
            return alert('Please fill up and select all the required fields..');
        }

        try {
            setLoading(true);
            const response = await axios.post('/request', formData, {
                responseType: 'blob',
            });

            const blob = new Blob([response.data], { type: 'application/pdf' });

            const pdfUrl = URL.createObjectURL(blob);

            window.open(pdfUrl, '_blank');

            setTimeout(() => URL.revokeObjectURL(pdfUrl), 10000);
            router.reload({
                only:['history']
            })
        } catch (error) {
            console.log(error);

        } finally {
            setLoading(false);
        }
    };




    const [pdfUrl, setPdfUrl] = useState<string | null>(null);

    const handlePreview = async () => {

        const data = new FormData();
        data.append('name', name);
        if (certificateForm.file) {
            data.append('file', certificateForm.file);
        } else {
            alert('No file selected');
            return;
        }
        try {
            setLoading(true);
            const response = await axios.post('/preview', data, {
                responseType: 'blob',
            });
            const blob = new Blob([response.data], { type: 'application/pdf' });
            const blobUrl = URL.createObjectURL(blob);
            setPdfUrl(blobUrl);
            setContent('preview');
        } catch (error) {
        } finally {
            setLoading(false);
        }
    }


    if (content == 'main') {
        return (
            <Authenticated>
                <Head title="Manage Certificate" />
                <SiteHeader title="Certification" />
                <div className='pl-3 pt-2  pr-3 w-full'>
                    <Tabs defaultValue="issue" className="">
                        <TabsList>
                            <TabsTrigger value="issue">Issuance</TabsTrigger>
                            <TabsTrigger value="history">History</TabsTrigger>
                            <TabsTrigger value="config">Certificate Configuration</TabsTrigger>
                        </TabsList>
                        <TabsContent value="issue">

                            <div className='w-full flex gap-x-1'>
                                <div className='w-3/6 border p-6 rounded shadow-sm'>
                                    <h1 className=' font-bold '>Certificate Issuance</h1>
                                    <p className='text-xs text-zinc-500'>Please Fill up all the required inputs and select resident to generate certificate.</p>
                                    <InputLabel className='mt-3'>Type:
                                        <Select onValueChange={(value) => {
                                            const cert = JSON.parse(value);
                                            handleChange("certificate_id", cert.id);
                                            handleChange("certificate_name", cert.name);
                                        }}>
                                            <SelectTrigger>
                                                <SelectValue placeholder="" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                {certification.map((item, index) => (
                                                    <SelectItem key={index} value={JSON.stringify({ id: item.id, name: item.name })}>
                                                        {item.name}
                                                    </SelectItem>
                                                ))} 
                                            </SelectContent>
                                        </Select>
                                    </InputLabel>

                                    <InputLabel className='mt-3'>Quantity:
                                        <Input
                                            placeholder=''
                                            type='number'
                                            className=''
                                            value={formData.quantity}
                                            onChange={(e) => handleChange("quantity", e.target.value)}
                                        /></InputLabel>

                                    <InputLabel className='mt-3'>Purpose:
                                        <Select onValueChange={(value) => handleChange("purpose", value)}>
                                            <SelectTrigger>
                                                <SelectValue placeholder="" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                {purpose.map((item, index) => (
                                                    <SelectItem key={index} value={item.name}>{item.name}</SelectItem>
                                                ))}
                                                <SelectItem value="Proof of Residency">Proof of Residency</SelectItem>
                                                <SelectItem value="Others">Others</SelectItem>
                                            </SelectContent>
                                        </Select></InputLabel>


                                    {formData.purpose == 'Others' ? <Input
                                        placeholder='Please specify'
                                        className='mt-3'
                                        value={formData.specify}
                                        onChange={(e) => handleChange("specify", e.target.value)}
                                    /> : <></>}


                                    <Button disabled={loading} className={`${loading ? 'bg-zinc-200 text-zinc-600' : ''} text-xs mt-4 w-full`} onClick={() => generateCert()}><img src='/icons/pdf.png' className='size-4' /> {loading ? "Please wait.." : 'Generate'}</Button>

                                </div>
                                <div className='w-full border p-2 shadow-sm rounded'>
                                    <div className='w-4/6 flex items-end gap-x-1'>
                                        <SearchInput
                                            value={search}
                                            onChange={(e) => setSearch(e.target.value)}
                                            onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                                            placeholder='Search..' />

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
                                    <Table className='border mt-1 text-xs'>
                                        {residentData.data.length == 0 ? <TableCaption>No record.</TableCaption> : <></>}
                                        <TableHeader>
                                            <TableRow>
                                                <TableHead>NAME</TableHead>
                                                <TableHead>CIVIL STATUS</TableHead>
                                                <TableHead>EMPLOYMENT STATUS</TableHead>
                                                <TableHead>ADDRESS</TableHead>
                                            </TableRow>
                                        </TableHeader>
                                        <TableBody>
                                            {residentData.data.map((item, index) => (
                                                <TableRow key={index} onClick={() => handleRowClick(item)}
                                                    className={`${formData?.resident_id === item.id ? 'dark:bg-blue-950 bg-blue-100' : 'hover:bg-gray-100 dark:hover:bg-slate-900 '}`}>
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
                                                    <TableCell>{item.civil_status}</TableCell>
                                                    <TableCell>{item.employment_status}</TableCell>
                                                    <TableCell>{item.present_address}</TableCell>
                                                </TableRow>
                                            ))}
                                        </TableBody>
                                    </Table>
                                    <Pagination meta={residentData} />
                                </div>
                            </div>
                        </TabsContent>
                        <TabsContent value="history"><History history={history} /></TabsContent>
                        <TabsContent value="config">
                            <div className='w-full flex justify-end pr-5'>
                                <Link href="/help" className='text-sm hover:underline text-blue-600'>Get Help?</Link>
                            </div>
                            <CertificateConfiguration setContent={setContent} setCertificates={setCertificates} certificates={certificates} />
                        </TabsContent>
                    </Tabs>

                </div>
            </Authenticated >
        )
    }


    if (content == 'newTemplate') {
        return (
            <form onSubmit={handleSubmit} className="w-full flex justify-center pt-10">
                <Head title="Create Certificate" />
                <div className="w-4/6 mt-5">
                    <h1 className="text-xl font-bold text-zinc-700 dark:text-zinc-300 flex items-center gap-2">
                        <button onClick={() => setContent('main')}><ChevronLeft /></button>
                        Create New Template
                    </h1>
                    <p className="text-zinc-500 mb-4 text-sm dark:text-zinc-400 ">
                        This will be used for generating official documents like Barangay Clearance,
                        Indigency, Residency, and other certificates.
                    </p>

                    <Label className="block mb-2 mt-4">
                        Type of Certificate:
                    </Label>
                    <Select
                        onValueChange={(value) => handleSelectChange('certificate_name', value)}
                    >
                        <SelectTrigger>
                            <SelectValue placeholder="" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="Barangay Clearance">Barangay Clearance</SelectItem>
                            <SelectItem value="Barangay Indigency">Barangay Indigency</SelectItem>
                            <SelectItem value="Barangay Residency">Barangay Residency</SelectItem>
                            <SelectItem value="Business Permit">Business Permit</SelectItem>
                            <SelectItem value="First Time Job Seeker">First Time Job Seeker</SelectItem>
                            {certificateList.map((item, index) => (
                                <SelectItem key={index} value={item.name}>{item.name}</SelectItem>
                            ))}
                            <SelectItem value="Others">Others</SelectItem>
                        </SelectContent>
                    </Select>

                    {certificateForm.certificate_name === 'Others' && (
                        <Label className="block mb-2 mt-4">
                            Specify:
                            <Input
                                className="mt-1"
                                name="specify"
                                value={certificateForm.specify}
                                onChange={handleInputChange}
                            />
                        </Label>
                    )}

                    <label
                        htmlFor="fileUpload"
                        className="flex flex-col items-center justify-center border-2 border-dashed border-zinc-300 rounded-xl h-40 cursor-pointer hover:bg-zinc-50 dark:hover:bg-slate-900 dark:border-slate-800 transition mt-4"
                    >
                        <Upload className="w-8 h-8 text-zinc-500 mb-2" />
                        <p className="text-zinc-600 text-sm font-medium">
                            {certificateForm.file ? 'File selected:' : 'Attach .docx file only'}
                        </p>
                        {certificateForm.file && (
                            <p className="text-xs text-zinc-500 mt-1 truncate max-w-[80%]">
                                {certificateForm.file.name}
                            </p>
                        )}
                        <Input
                            id="fileUpload"
                            type="file"
                            accept=".docx"
                            onChange={handleFileChange}
                            className="hidden"
                        />
                    </label>
                    <div className='w-full flex items-center justify-end gap-x-2'>
                        {loading ?
                            <>
                                <Button type="button" className='bg-zinc-400 mt-3 text-zinc-900' disabled={loading} >Loading... Please Wait...</Button>
                            </>
                            :
                            <>
                                <Button type="button" onClick={() => handlePreview()} disabled={loading} className={`text-sm dark:text-black dark:bg-yellow-500 mt-3`}>Preview</Button>
                                <Button type="submit" disabled={loading} className={`dark:bg-blue-800  text-sm mt-3`}>Save</Button>
                            </>}

                    </div>
                </div>
            </form>
        );
    }

    if (content === 'preview') {
        return (
            <div className="w-full h-[90rem] p-4 flex justify-center bg-zinc-800">
                <Head title="Certificate Preview" />
                <div className='w-4/6'>
                    <div className='w-full items-end flex justify-between mb-3'>
                        <h1 className='text-lg font-bold text-white'>Preview</h1>
                        <Button onClick={() => { setContent('newTemplate'); setPdfUrl(null) }}><X /></Button>
                    </div>
                    {pdfUrl ? (
                        <iframe
                            src={`${pdfUrl}#toolbar=0`}
                            width="100%"
                            height="100%"
                            title="PDF Preview"
                            className=""
                        />
                    ) : (
                        <p>Loading preview...</p>
                    )}
                </div>
            </div>
        );
    }

}
