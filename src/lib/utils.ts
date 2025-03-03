import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}


export const getUniqueCategories = (data: any[], key: string): string[] => {
  const categories = data.map((item) => item[key]);
  return ["All", ...Array.from(new Set(categories))];
};