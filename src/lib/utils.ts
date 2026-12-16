import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

const dateFormat = new Intl.DateTimeFormat('pl-PL', {
    dateStyle: 'long',
    timeZone: 'UTC',
});

export function formatDate(isoDate: string) {
    return dateFormat.format(new Date(isoDate));
}

export function todayIso() {
    // The sv-SE locale formats dates as YYYY-MM-DD, in local time
    return new Date().toLocaleDateString('sv-SE');
}
