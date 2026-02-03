import { SiteHeader } from '@/Components/site-header'
import Authenticated from '@/Layouts/AuthenticatedLayout'
import { Head } from '@inertiajs/react'
import React from 'react'

export default function Instruction() {
  return (
    <Authenticated>
      <Head title="Get Help" />
      <SiteHeader title='Guide & Instructions' />
      <div className='w-full p-2'>
        <div className='p-4'>
          <div className='text-4xl font-bold pl-10 pr-10'>
            Introduction
          </div>
          <div className='pt-4 pl-14 pr-14 text-base '>
            <p className='dark:text-zinc-300 text-slate-600 font-normal text-justify'>The Certification Function is a dynamic feature within the Barangay Management System,
              allowing for the creation, management, and issuance of various barangay certificates,
              such as the Certificate of Indigency. Before using this function, you need to configure the
              certification settings to tailor them to the specific needs of your barangay.</p> <br />
            <p className='dark:bg-slate-900 dark:border-zinc-800 dark:text-zinc-300 text-slate-600 font-normal text-justify p-10 border rounded-md border-red-200 shadow-md bg-red-50'><b className='text-red-700 dark:text-red-600'>Take Note! </b>When creating a certificate template, always use a DOCX file to ensure the feature works properly.</p> <br />
            <p className='text-slate-600 text-justify font-bold dark:text-zinc-300'>Here are steps to use this certification correctly.</p> <br />

            <p className='text-slate-600 font-normal text-justify dark:text-zinc-300'>Before adding a certificate template you need to do the configuration first.</p> <br />

            <div className='w-full pl-10 pr-10 pt-5 '>
              <img src="/icons/template_cert.png" alt="" className='h-[70rem] w-full' />
            </div>

            <p className='text-slate-600 font-bold flex justify-center text-justify dark:text-zinc-300'>Figure 1</p> <br />

            <div className='p-5 rounded w-full dark:bg-slate-900 dark:border-zinc-800 dark:text-zinc-300 bg-blue-50 border shadow-md border-blue-100 '>
              <p className='text-slate-600 dark:text-zinc-300 font-normal text-justify'>As you can see in <b>Figure 1.</b> The image you see is a template that use special key words
                to access a certain data. In figure 1 image you see the key word <b>{"${resident_name}"}</b> represents to the name/fullname of that residents you want to
                generate a certificate.</p> <br />

              <p className='dark:text-zinc-300 text-slate-600 font-normal text-justify'>After that, this will be the result of the certificate you want to generate.</p> <br />

            </div>
            <div className='w-full pl-10 pr-10 pt-5 '>
              <img src="/icons/template_complete.png" alt="" className='h-[70rem] w-full' />
            </div>

            <p className='dark:bg-slate-900 dark:border-zinc-800 dark:text-zinc-300 mt-8 text-slate-600 font-normal text-justify p-10 border rounded-md border-red-200 shadow-md bg-red-50'><b className='text-red-700 dark:text-red-500'>Take Note! </b>Use a simple template with normal margins to avoid layout issues. Complex templates can break the design. Ensure the margins are standard so the function works smoothly without causing any problems.</p> <br />

            <p className='text-slate-600 text-justify mt-10  font-bold dark:text-zinc-300'>These are the list of special keys you can use to access certain data in the certificate.</p> <br />



            <div className='border font-normal text-sm rounded-md shadow-md p-5'>
              <b className='text-lg'>Resident Data</b>
              <ul>
                <li>{"${resident_name}"} - Full Name of resident.</li>
                <li>{"${age}"} - Age of resident</li>
                <li>{"${gender}"} - Gender of that resident</li>
                <li>{"${address}"} - address of resident combination of street & house number</li>
              </ul>

              <b className='text-lg'>Other Data</b>
              <ul>
                <li>{"${day}"} - day now</li>
                <li>{"${month}"} - month now</li>
                <li>{"${year}"} - year now</li>
              </ul>
            </div>

            <p className='text-slate-600 font-normal mt-6 text-justify dark:text-zinc-300'>That is the list of special key words that you can use to configure your barangay certification.</p> <br />

            <p className='dark:bg-slate-900 dark:border-zinc-800 dark:text-zinc-300 text-slate-600 font-normal text-justify p-10 border rounded-md border-red-200 shadow-md bg-red-50'><b className='text-red-700 dark:text-red-500'>Take Note! </b>
              Not all special keys in the list are accessible; it depends on the resident's data. If a resident lacks a certain attribute (e.g., no mother’s name), that keyword will not appear on the certification..</p> <br />
            <p className='dark:bg-slate-900 dark:border-zinc-800 dark:text-zinc-300 text-lg text-center p-10 border rounded-md shadow-lg bg-gray-50 font-bold flex justify-center items-center w-full'>
              That's all! Thank you for taking the time to read. We hope the instructions and guidelines are clear and helpful. Enjoy using the system, and feel free to reach out if you need any further assistance!
            </p>
          </div>



        </div>
      </div>
    </Authenticated>
  )
}
