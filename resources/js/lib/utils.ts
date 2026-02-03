import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function calculateAge(birthdate: string, asOfDate: Date = new Date()): number {
  const birth = new Date(birthdate);
  let age = asOfDate.getFullYear() - birth.getFullYear();
  const m = asOfDate.getMonth() - birth.getMonth();

  // If birth month/day hasn't occurred yet this year, subtract 1
  if (m < 0 || (m === 0 && asOfDate.getDate() < birth.getDate())) {
    age--;
  }

  return age;
}



export function getRandomTextColor() {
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


export function formatDateToReadable(dateString: string): string {
  const date = new Date(dateString);

  if (isNaN(date.getTime())) return 'Invalid Date';

  const options: Intl.DateTimeFormatOptions = {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  };

  return date.toLocaleDateString('en-US', options);
}

// Generates a consistent random-looking color based on a string
export function stringToColor(str: string): string {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = str.charCodeAt(i) + ((hash << 5) - hash);
  }
  const color = '#' + ((hash >> 24) & 0xff).toString(16).padStart(2, '0') +
                ((hash >> 16) & 0xff).toString(16).padStart(2, '0') +
                ((hash >> 8) & 0xff).toString(16).padStart(2, '0');
  return color.slice(0, 7); // Ensure it's a valid 6-char hex
}
