import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}


// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const getUniqueCategories = (data: any[], key: string): string[] => {
  const categories = data.map((item) => item[key]);
  return ["All", ...Array.from(new Set(categories))];
};

// upper case first letter of a string
export const upperCaseFirstLetter = (str: string): string => {
  if (!str) return str;
  return str.charAt(0).toUpperCase() + str.slice(1);
};



// change date from MM/DD/YYYY to MM YYYY format as string like "Aug 2023 - Dec 2023"
export function formatDate(date: string): string {
  const options: Intl.DateTimeFormatOptions = { month: 'short', year: 'numeric', timeZone: 'UTC' }
  return new Date(date).toLocaleDateString('en-US', options)
}

export function makePeriod(startDate: string, endDate?: string | null): string {
  const start = formatDate(startDate)
  const end = endDate ? formatDate(endDate) : 'Present'
  return `${start} - ${end}`
}
