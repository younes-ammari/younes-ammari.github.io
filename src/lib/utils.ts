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