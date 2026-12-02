import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

/**
 * Penggabung className standar shadcn/Lightswind.
 * `clsx` menyusun kelas kondisional, `twMerge` membuang konflik utility
 * Tailwind (mis. `px-4` vs `px-8`) dengan memenangkan yang terakhir.
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
