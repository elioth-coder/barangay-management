import { SiteHeader } from '@/Components/site-header';
import Authenticated from '@/Layouts/AuthenticatedLayout';
import { Head } from '@inertiajs/react';
import { ChartPieDonutText } from './ChartPieDonutText';

import {
    Table,
    TableBody,
    TableCaption,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/Components/ui/table"
import { formatDateToReadable } from '@/lib/utils';
import CertificateRequestsBarChart from './CertificateRequestBarChart';
import { RadialChart } from './RadialChart';

interface CertificateRequestMonth {
    month: string;
    total: number;
}

interface Props {
    sexCounts: {
        sex: 'Male' | 'Female';
        total: number;
        percentage: number;
    }[];
    employmentCounts: {
        employment_status: string;
        total: number;
        percentage: number;
    }[];
    totalResidents: number;
    certificateRequestsByMonth: CertificateRequestMonth[];
    recentRequest: any[],
    jobseeker: any[],
    seekerYear: any[]
}

export default function Dashboard({ seekerYear, jobseeker, sexCounts, employmentCounts, totalResidents, certificateRequestsByMonth, recentRequest }: Props) {


    const sexChartData = sexCounts.map((item) => ({
        label: item.sex,
        value: item.total,
        fill: item.sex === "Male" ? "#3B82F6" : "#EC4899",
    }))

    const employmentChartData = employmentCounts.map((item) => ({
        label: item.employment_status,
        value: item.total,
        fill: (() => {
            if(item.employment_status === "Not-mentioned")
                return "#8110B9";
            if(item.employment_status === "Employed")
                return "#10B981";
            if(item.employment_status === "Unemployed")
                return "#EF4444";
            if(item.employment_status === "Student")
                return "#FACC15";
            if(item.employment_status === "Self-employed")
                return "#15FACC";
            if(item.employment_status === "Retired")
                return "#CCFA15";

            return "8110B9";
        })()
    }))

    const chartData = certificateRequestsByMonth.map(item => {
        const [year, month] = item.month.split('-');
        const date = new Date(parseInt(year), parseInt(month) - 1);
        const monthLabel = date.toLocaleString('default', { month: 'short' });
        return {
            month: monthLabel,
            certificates: item.total,
        };
    });

    return (
        <Authenticated>
            <Head title="Dashboard" />
            <SiteHeader title="Dashboard" />

            <div className='p-3 dark:text-zinc-200 text-zinc-700'>
                <div className='grid grid-cols-2 gap-3'>
                    <div className='w-full flex border h-[15rem] p-6 rounded hover:scale-95 transition-transform'>
                        <div className='w-full mt-2 overflow-y-scroll'>
                            <h1 className='text-xl font-bold'>Resident Analytics</h1>

                            {sexCounts.map(item => (
                                <div key={item.sex} className='flex items-center gap-x-2 mt-2'>
                                    <div className={`size-4 rounded-full ${item.sex === 'Male' ? 'bg-blue-500' : 'bg-pink-500'}`} />
                                    <div className='flex justify-between w-full'>{item.sex}: {item.total} <div>({item.percentage}%)</div></div>
                                </div>
                            ))}

                            {employmentCounts.map(item => {
                                const color = item.employment_status === 'Employed'
                                    ? 'bg-green-500'
                                    : item.employment_status === 'Unemployed'
                                        ? 'bg-red-500'
                                        : 'bg-yellow-500';
                                return (
                                    <div key={item.employment_status} className='flex items-center gap-x-2 mt-2'>
                                        <div className={`size-4 rounded-full ${color}`} />
                                        <div className='flex justify-between w-full'>{item.employment_status}: {item.total} <div>({item.percentage}%)</div></div>
                                    </div>
                                );
                            })}
                        </div>
                        <ChartPieDonutText data={employmentChartData} total={totalResidents} centerLabel="Residents" />
                    </div>


                    <div className=" w-full p-6 h-[15rem] border flex items-start ">
                        <div className='w-1/6'>
                            <h1 className='text-lg font-bold mt-2'>Certificate Request Per Month</h1>
                        </div>
                        <div className='w-full'>
                            <CertificateRequestsBarChart data={chartData} />
                        </div>
                    </div>

                </div>

                <div className='w-full p-2 gap-x-3 flex '>
                    <div className='w-full overflow-y-scroll'>
                        <h1 className="text-lg ">Recently Requested</h1>
                        <Table className='border mt-1'>
                            {recentRequest.length == 0 ? <TableCaption>No record.</TableCaption> : <></>}
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Name</TableHead>
                                    <TableHead>Request</TableHead>
                                    <TableHead>Quantity</TableHead>
                                    <TableHead>Date Issued</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {recentRequest.map((item, index) => (
                                    <TableRow key={index}>
                                        <TableCell className="font-medium">{item.resident.first_name} {item.resident?.middle_name} {item.resident.last_name}</TableCell>
                                        <TableCell>{item.certificate_name}</TableCell>
                                        <TableCell>{item.quantity}</TableCell>
                                        <TableCell>{formatDateToReadable(item.created_at)}</TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </div>
                    <div className='w-full'>
                        <h1 className='mb-2'>First Time Job Seeker</h1>
                        <RadialChart count={jobseeker} seekerYear={seekerYear}/>
                    </div>
                </div>
            </div>
        </Authenticated>
    );
}
