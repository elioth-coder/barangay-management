// import axios from 'axios';
// import {  FilePlus2, X } from 'lucide-react';
// interface Props {
//     setContent: (content: string) => void;
//     certificates: [],
//     setCertificates: (Certificate: any[]) => void;
// };

// export default function CertificateConfiguration({ setContent, certificates, setCertificates }: Props) {

//     function getRandomTextColor() {
//         const colors = [
//             'text-red-500',
//             'text-green-500',
//             'text-blue-500',
//             'text-yellow-500',
//             'text-purple-500',
//             'text-pink-500',
//             'text-indigo-500',
//             'text-teal-500',
//         ];

//         const randomIndex = Math.floor(Math.random() * colors.length);
//         return colors[randomIndex];
//     }

//     const handleDelete = async (id: number | string) => {
//         if (!window.confirm('Are you sure you want to delete this certificate?')) return;

//         try {
//             await axios.delete(`/certificates/${id}`);
//             setCertificates((prev) => prev.filter((item) => item.id !== id));
//             alert('Certificate deleted successfully.');
//         } catch (error) {
//             alert('Failed to delete certificate.');
//             console.error(error);
//         }
//     };

//     return (
//         <div className="w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
//             <button onClick={() => setContent('newTemplate')} className="w-full dark:hover:bg-slate-900 dark:border-zinc-600 text-zinc-500 dark:text-zinc-300 border-2 border-dashed border-zinc-300 hover:border-blue-500 hover:bg-blue-50 transition-all cursor-pointer flex flex-col items-center justify-center rounded-2xl h-44 hover:scale-95">
//                 <FilePlus2 className="size-6 mb-2" />
//                 <p className="text-sm font-semibold">Add New Template</p>
//             </button>

//             {certificates.map((item, index) => (
//                 <div key={index} className='w-full dark:border-zinc-600 dark:text-zinc-300 text-zinc-600 relative text-center border-2 border-zinc-200 hover:border-zinc-200 dark:hover:bg-slate-900 hover:bg-zinc-50 transition-all cursor-pointer flex flex-col items-center justify-center rounded-2xl h-44'>
//                     <div>
//                         <img src="/icons/word.png" className={`${getRandomTextColor()} m-auto size-7`} />
//                         <h1 className='mt-1 text-sm font-medium'>{item.name}</h1>
//                     </div>
//                     <button
//                         onClick={() => handleDelete(item.id)}
//                         className="absolute top-2 right-2 text-zinc-500 hover:text-red-600 transition"
//                         aria-label="Delete certificate"
//                         type="button"
//                     >
//                         <X className="w-5 h-5" />
//                     </button>
//                 </div>
//             ))}
//         </div>
//     );
// }


import axios from 'axios';
import { FilePlus2, X } from 'lucide-react';

interface Certificate {
  id: number | string;
  name: string;
    file: string | File;
}

interface Props {
  setContent: (content: string) => void;
  certificates: Certificate[];  // typed as array of Certificate
  setCertificates: React.Dispatch<React.SetStateAction<Certificate[]>>; // standard setter type
}

export default function CertificateConfiguration({ setContent, certificates, setCertificates }: Props) {
  function getRandomTextColor() {
    const colors = [
      'text-red-500',
      'text-green-500',
      'text-blue-500',
      'text-yellow-500',
      'text-purple-500',
      'text-pink-500',
      'text-indigo-500',
      'text-teal-500',
    ];

    const randomIndex = Math.floor(Math.random() * colors.length);
    return colors[randomIndex];
  }

  const handleDelete = async (id: number | string) => {
    if (!window.confirm('Are you sure you want to delete this certificate?')) return;

    try {
      await axios.delete(`/certificates/${id}`);
      setCertificates((prev) => prev.filter((item) => item.id !== id));
      alert('Certificate deleted successfully.');
    } catch (error) {
      alert('Failed to delete certificate.');
      console.error(error);
    }
  };

  return (
    <div className="w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
      <button
        onClick={() => setContent('newTemplate')}
        className="w-full dark:hover:bg-slate-900 dark:border-zinc-600 text-zinc-500 dark:text-zinc-300 border-2 border-dashed border-zinc-300 hover:border-blue-500 hover:bg-blue-50 transition-all cursor-pointer flex flex-col items-center justify-center rounded-2xl h-44 hover:scale-95"
      >
        <FilePlus2 className="size-6 mb-2" />
        <p className="text-sm font-semibold">Add New Template</p>
      </button>

      {certificates.map((item, index) => (
        <div
          key={index}
          className="w-full dark:border-slate-800 dark:text-zinc-300 text-zinc-600 relative text-center border-2 border-zinc-200 hover:border-zinc-200 dark:hover:bg-slate-900 hover:bg-zinc-50 transition-all cursor-pointer flex flex-col items-center justify-center rounded-2xl h-44"
        >
          <div>
            <img src="/icons/word.png" className={`${getRandomTextColor()} m-auto size-7`} />
            <h1 className="mt-1 text-sm font-medium">{item.name}</h1>
          </div>
          <button
            onClick={() => handleDelete(item.id)}
            className="absolute top-2 right-2 text-zinc-500 hover:text-red-600 transition"
            aria-label="Delete certificate"
            type="button"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      ))}
    </div>
  );
}
