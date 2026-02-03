import React, { useEffect, useState } from 'react'
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/Components/ui/select"
import { Label } from "@/Components/ui/label"

import { OctagonAlert } from 'lucide-react'
import axios from 'axios'
import { Head, router } from '@inertiajs/react'
import { RadioGroup, RadioGroupItem } from "@/Components/ui/radio-group"
import { Input } from '@/Components/ui/input'
import { Button } from '@/Components/ui/button'
import { FormState } from '@/types/resident'

interface FormProps {
    toEdit?: FormState | null;
    setContent?: React.Dispatch<React.SetStateAction<string>>;
    isNew?: boolean;
    barangayName: any;
}


const ApplicationForm: React.FC<FormProps> = ({ toEdit, setContent, isNew = false, barangayName }) => {

    const [loading, setLoading] = useState<boolean>(false);

    const initialForm: FormState = {
        id: null,
        first_name: '',
        middle_name: '',
        last_name: '',
        suffix: '',
        birthdate: '',
        sex: '',
        religion: '',
        civil_status: '',

        employment_status: '',
        occupation: '',
        monthly_salary: '',

        email: '',
        contact_number: '',
        permanent_address: '',
        present_address: '',

        image: null,
    };

    const [profileImage, setProfileImage] = useState<string | null>(null);
    const [formData, setFormData] = useState<FormState>(toEdit ?? initialForm);
    const [errors, setErrors] = useState<{ [key in keyof FormState]?: boolean }>({});
    const [statusDetail, setStatusDetail] = useState<string>('');
    const [errorDetail, setErrorDetail] = useState<string>('');
    const [sameAddress, setSameAddress] = useState<boolean>(false);

    useEffect(() => {
        if (toEdit) {
            setFormData(toEdit);
            if (toEdit.image && toEdit.image instanceof File) {
                const imageUrl = URL.createObjectURL(toEdit.image);
                setProfileImage(imageUrl);
            } else if (typeof toEdit.image == 'string') {
                // If the profile is a string URL from the backend (e.g., in edit mode)
                const imageUrl = `${import.meta.env.VITE_BACKEND_URL}storage/${toEdit.image}`;
                setProfileImage(imageUrl);
            }
        }

        if (!isNew) {
            resetForm();
        }
    }, []);
    const validateForm = () => {
        const requiredFields: (keyof FormState)[] = [
            'first_name', 'last_name', 'birthdate', 'sex', 'permanent_address',
            'religion', 'contact_number', 'civil_status',
            'employment_status', 'present_address'
        ];

        const newErrors: { [key in keyof FormState]?: boolean } = {};

        requiredFields.forEach((field) => {
            const value = formData[field];
            if (!value || (typeof value === 'string' && value.trim() === '')) {
                newErrors[field] = true;
                setErrorDetail('Please fill up all the required fields.')
            }
        });

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };


    const resetForm = () => {
        setFormData(initialForm);
    };


    // For regular inputs (text, number, date)
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value,
        }));
    };


    // For selects
    const handleSelectChange = (name: keyof FormState, value: string) => {
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    // For gender radio
    const handleGenderChange = (value: string) => {
        setFormData(prev => ({ ...prev, sex: value }));
    };

    // Handle file change and display the image preview
    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files ? e.target.files[0] : null;

        if (file) {
            setFormData((prev) => ({ ...prev, image: file }));

            // Create a URL for the selected image
            const fileURL = URL.createObjectURL(file);
            setProfileImage(fileURL);
        }
    };


    const handleSubmit = async () => {
        if (!validateForm()) return;
        const form = new FormData();
        Object.entries(formData).forEach(([key, value]) => {
            if (key === 'image' && value instanceof File) {
                form.append(key, value);
            } else if (typeof value === 'string' || typeof value === 'number') {
                form.append(key, String(value)); // ensure string
            }
        });

        try {
            setLoading(true);
            setStatusDetail('Please wait...')
            const response = await axios.post('residents', form, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
            });

            if (response.status === 200) {
                setStatusDetail('Saving Information...')
                router.reload({
                    only: ['residentData'],
                });
            }
        } catch (error: any) {
            if (error.response && error.response.status === 422) {
                setErrors(error.response.data.errors); 
            } else {
            }
        } finally {
            setErrorDetail('')
            setStatusDetail('')
            setLoading(false);
            resetForm();
            setContent?.('main');
        }
    };

    const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const isChecked = e.target.checked;
        setSameAddress(isChecked);

        if (isChecked) {
            setFormData(prev => ({
                ...prev,
                present_address: prev.permanent_address,
            }));
        } else {
            setFormData(prev => ({
                ...prev,
                present_address: '',
            }));
        }
    };


    return (
        <div className='w-full  bg-white dark:text-zinc-800'>
            <Head title={`${!isNew ? "Registration Form" : "Update Information"}`} />
            <div className='text-center items-center pb-10 pl-10 pr-10 pt-8 flex gap-x-2'>
                <div className='w-2/6 flex justify-end items-center gap-x-2'>
                    <img src="/icons/tinio.png" alt="" className='h-[4rem] w-[4rem]' />
                    <img src={`${barangayName?.logo ? "/storage/" + barangayName?.logo  :  "/icons/concepcion.png"}`} alt="" className='h-[3.5rem] w-[3.5rem] rounded-full' />
                </div>
                <div className='w-full text-left leading-tight'>
                    <h6 className='text-[12px] font-medium'>Republic of the Philippines</h6>
                    <h4 className='text-[14px] font-bold'>Province of Nueva Ecija Municipality of General Tinio</h4>
                    <h1 className='font-bold text-[16px] text-sky-700'>Barangay. {barangayName?.name || 'Barangay Name'}</h1>
                </div>
                <div className='w-2/6'>
                    {/* <img src="/logo/mswd.png" alt="" className='h-[5rem] w-[5rem]'/> */}
                </div>
            </div>


            <div className="relative w-full bg-sky-800 h-12 mt-10 flex items-center px-6">
  
                <div className="absolute left-32 top-1/2 bg-white p-1 rounded-full -translate-y-1/2">
                    <img
                        src={`${barangayName?.logo ? "/storage/" + barangayName?.logo  :  "/icons/concepcion.png"}`}
                        alt="Logo"
                        className="h-24 w-24 object-contain  rounded-full border-sky-800 border-4 shadow-xl "
                    />
                </div>


                <div className="flex-1 text-center">
                    <h1 className="text-xl font-bold text-white uppercase">
                        PERSONAL INFORMATION
                    </h1>
                </div>
            </div>
            <h1 className='text-center mt-4 text-xl font-bold text-sky-700'>New Application</h1>
            <p className='text-[12px] text-justify pl-5 pr-5 leading-tight indent-10'>NOTE: Please fill out all required information accurately and completely before answering each item below. For questions that do not apply to you, you may leave them blank. Required fields are marked with an asterisk (*) — please ensure they are properly filled out. Your honest and complete responses will help the Barangay maintain an accurate and up-to-date database of residents. This information will serve as an important reference in planning and delivering effective programs and services that promote the well-being, safety, and development of our community.</p>
            <b className='pl-5 text-[12px] text-red-700 '>* items with an asterisk(*) are required</b>



            <div className='p-2 w-full  mt-5 pl-5 text-sky-800 font-bold text-[14px]'>I. PERSONAL INFORMATION</div>
            <div className='w-full p-5'>
                <div className='flex items-center gap-x-2'>
                    <Label className="w-full text-[11px]">First Name: <small className='text-red-800 text-[14px] font-bold'>*</small>
                        <Input
                            name="first_name"
                            value={formData.first_name}
                            onChange={handleChange}
                            className={`w-full ${errors.first_name ? 'border-red-500 border' : ''}`}
                        />

                    </Label>
                    <Label className="w-full text-[11px]">Middle Name:
                        <Input
                            name="middle_name"
                            value={formData.middle_name}
                            onChange={handleChange}
                        />

                    </Label>
                    <Label className="w-full text-[11px]">Last Name: <small className='text-red-800 text-[14px] font-bold'>*</small>
                        <Input
                            name="last_name"
                            value={formData.last_name}
                            onChange={handleChange}
                            className={`w-full ${errors.last_name ? 'border-red-400 border' : ''}`}
                        />

                    </Label>
                    <Label className="w-[150px] text-[11px]">Suffix:
                        <Select onValueChange={(value) => handleSelectChange('suffix', value)}>
                            <SelectTrigger className="w-[80px]" >
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="JR">JR</SelectItem>
                                <SelectItem value="SR">SR</SelectItem>
                                <SelectItem value="II">II</SelectItem>
                                <SelectItem value="III">III</SelectItem>
                                <SelectItem value="IV">IV</SelectItem>
                                <SelectItem value="V">V</SelectItem>
                                <SelectItem value="VI">VI</SelectItem>
                            </SelectContent>
                        </Select>
                    </Label>
                </div>
            </div>

            <div className='flex items-center gap-x-3 mt-2 pl-5 b'>
                <Label className="w-[260px] text-[11px]">Birthdate: <small className='text-red-800 text-[14px] font-bold'>*</small>
                    <Input type='date'
                        name="birthdate"
                        value={formData.birthdate}
                        onChange={handleChange}
                        className={`w-full ${errors.birthdate ? 'border-red-500 border' : ''}`}
                    />
                </Label>


                <div className='h-14 '>

                    <Label className=" text-[11px] mb-2">Sex: <small className='text-red-800 text-[14px] font-bold'>*</small>
                    </Label>

                    <RadioGroup value={formData.sex} onValueChange={handleGenderChange} defaultValue="option-one" className='flex items-start'>
                        <div className="flex items-center space-x-2">
                            <RadioGroupItem value="Male" id="option-one" className={`w-full ${errors.sex ? 'border-red-500 border' : ''}`} />
                            <Label htmlFor="option-one" className='text-[12px]'>Male</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                            <RadioGroupItem value="Female" id="option-two" className={`w-full ${errors.sex ? 'border-red-500 border' : ''}`} />
                            <Label htmlFor="option-two" className='text-[12px]'>Female</Label>
                        </div>
                    </RadioGroup>

                </div>



            </div>

            <div className='w-full p-5 mt-2'>

                <div className='flex items-center gap-x-2 text-[11px]'>
                    <Label className="w-full text-[11px]">Religion: <small className='text-red-800 text-[14px] font-bold'>*</small>
                        <Select
                            value={formData.religion}
                            onValueChange={(value) => handleSelectChange('religion', value)}>
                            <SelectTrigger className={`w-full ${errors.religion ? 'border-red-500 border' : ''}`}>
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="Catholic">Catholic</SelectItem>
                                <SelectItem value="Islam">Islam</SelectItem>
                                <SelectItem value="Iglesia ni Cristo">
                                    Iglesia ni Cristo
                                </SelectItem>
                                <SelectItem value="Evangelicals">
                                    Evangelicals
                                </SelectItem>
                                <SelectItem value="Protestant">
                                    Protestant
                                </SelectItem>
                                <SelectItem value="Baptist">Baptist</SelectItem>
                                <SelectItem value="Seventh-day Adventist">
                                    Seventh-day Adventist
                                </SelectItem>
                                <SelectItem value="Aglipayan">Aglipayan</SelectItem>
                                <SelectItem value="UCCP">UCCP</SelectItem>
                                <SelectItem value="Born Again">
                                    Born Again
                                </SelectItem>
                                <SelectItem value="Jehovah's Witnesses">
                                    Jehovah's Witnesses
                                </SelectItem>
                                <SelectItem value="Others">Others</SelectItem>
                            </SelectContent>
                        </Select>
                    </Label>
                    <Label className="w-full text-[11px]">Civil Status: <small className='text-red-800 text-[14px] font-bold'>*</small>
                        <Select
                            value={formData.civil_status}
                            onValueChange={(value) => handleSelectChange('civil_status', value)}>
                            <SelectTrigger className={`w-full ${errors.civil_status ? 'border-red-500 border' : ''}`}>
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="Single">Single</SelectItem>
                                <SelectItem value="Married">Married</SelectItem>
                                <SelectItem value="Live-In">Live-In</SelectItem>
                                <SelectItem value="Widowed">Widowed</SelectItem>
                                <SelectItem value="Divorced">Divorced</SelectItem>
                                <SelectItem value="Anull">Anull</SelectItem>
                            </SelectContent>
                        </Select>
                    </Label>

                </div>
            </div>


            <div className='p-2 w-full text-sky-800 mt-5 pl-5 font-bold text-[14px]'>II. SOCIOECONOMIC INFORMATION</div>

            <div className='flex items-center gap-x-2 mt-4 pl-5 pr-5'>
                <Label className="w-full text-[11px]">Employment Status: <small className='text-red-800 text-[14px] font-bold'>*</small>
                    <Select
                        value={formData.employment_status}
                        onValueChange={(value) => handleSelectChange('employment_status', value)}>
                        <SelectTrigger className={`w-full ${errors.employment_status ? 'border-red-500 border' : ''}`}>
                            <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="Employed">Employed</SelectItem>
                            <SelectItem value="Self-Employed">Self-Employed</SelectItem>
                            <SelectItem value="Not-Employed">Not-Employed</SelectItem>
                        </SelectContent>
                    </Select>
                </Label>
                <Label className="w-full text-[11px]">Occupation:
                    <Input name="occupation"
                        value={formData.occupation}
                        onChange={handleChange} />
                </Label>
                <Label className="w-full text-[11px]">Monthly Salary:
                    <Select
                        value={formData.monthly_salary}
                        onValueChange={(value) => handleSelectChange('monthly_salary', value)}>
                        <SelectTrigger className={`w-full ${errors.monthly_salary ? 'border-red-500 border' : ''}`}>
                            <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="No Income">
                                No Income
                            </SelectItem>
                            <SelectItem value="Salary is equal to or below ₱13,000">
                                Salary is equal to or below ₱13,000
                            </SelectItem>
                            <SelectItem value="Salary is above ₱13,000">
                                Salary is above ₱13,000
                            </SelectItem>
                        </SelectContent>
                    </Select>
                </Label>

            </div>


            <div className='p-2 w-full text-sky-800 mt-5 pl-5 font-bold text-[14px]'>III. CONTACT INFORMATION</div>

            <div className='flex items-center gap-x-2 mt-4 pl-5 pr-5'>
                <Label className="w-full text-[11px]">Permanent Address: <small className='text-red-800 text-[14px] font-bold'>*</small>
                    <Input name="permanent_address"
                        value={formData.permanent_address}
                        onChange={handleChange}
                        className={`w-full ${errors.permanent_address ? 'border-red-500 border' : ''}`}
                    />
                </Label>
            </div>


            <div className='flex items-center gap-x-2 mt-4 pl-5 pr-5'>
                <Label className="w-full text-[11px]">Present Address:   (check if the same as permanent address)<input checked={sameAddress}
                    onChange={handleCheckboxChange} type="checkbox" className='rounded ' />
                    <Input name="present_address"
                        value={formData.present_address}
                        onChange={handleChange}
                        disabled={sameAddress}
                    />
                </Label>
            </div>

            <div className='flex items-center gap-x-2 mt-4 pl-5 pr-5'>

                <Label className="w-full text-[11px]">Email:
                    <Input name="email"
                        value={formData.email}
                        onChange={handleChange} />
                </Label>
                <Label className="w-full text-[11px]">Contact #:
                    <Input name="contact_number"
                        value={formData.contact_number}
                        onChange={handleChange} />
                </Label>

            </div>


            <div className='p-2 w-full text-sky-800 mt-5 pl-5  font-bold text-[14px]'>II. RESIDENT'S PROFILE PICTURE</div>

            <div className='flex items-center gap-x-2 mt-4 pl-5 pr-5'>
                <div className="w-full mt-2">
                    <h1 className="font-bold">ATTACH YOUR LATEST PHOTO</h1>
                    <div className="flex items-center w-full">
                        <div className="w-3/6">
                            <div className="w-[15rem] h-[15rem] border-black mt-3 flex items-center justify-center overflow-hidden">
                                {/* Display the uploaded image */}
                                <img
                                    src={profileImage ?? '/icons/unknown.png'} // If no image, show default
                                    className="h-full border w-full text-gray-400 object-cover"
                                    alt="Profile Preview"
                                />
                            </div>
                            <Input
                                type="file"
                                className="w-[240px] dark:text-zinc-800"
                                onChange={handleFileChange} // Handle the file selection
                            />
                        </div>
                        <div className="w-full text-sm">
                            <p>
                                Take a clear, recent close-up photo (around 2x2 size) of the resident’s face using a camera or phone. Then click "Choose File" to select and attach the image from your device.

                            </p>
                            <div className="flex items-center gap-x-2 mt-14">
                                <OctagonAlert className="text-red-700 h-12 w-12" />
                                <p className='text-red-700 font-medium'>
                                    Do not upload full-body or old photos. Only a clear, current facial photo is required.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className='mt-5 p-5 '>
                <div className='flex gap-x-3'>
                    {loading ?
                        <Button disabled={true} className='bg-sky-300 dark:text-zinc-200 text-sky-500 hover:bg-green-700 w-[240px] rounded'>{toEdit ? "Update Information" : "Save"}</Button> :
                        <Button onClick={() => handleSubmit()} className='bg-sky-800 dark:text-zinc-200 hover:bg-green-700 w-[240px] rounded'>{toEdit ? "Update Information" : "Save"}</Button>}
                    <Button variant='outline' onClick={() => setContent?.('main')} className='dark:text-zinc-200 dark:bg-red-600 border-sky-800 w-[240px] text-sky-900 rounded'>Cancel</Button>
                </div>
                <p className={` mt-8 ${statusDetail == '' ? "text-red-700" : "text-green-700"}`}>{statusDetail ? statusDetail : errorDetail}</p>
            </div>

        </div >
    )
}

export default ApplicationForm;

