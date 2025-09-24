
export interface Patient {
    id: number;
    name: string;
    age: number;
    gender: 'Male' | 'Female' | 'Other';
    contact: string;
    email: string;
    address: string;
    bloodGroup: string;
    lastVisit: string;
    medicalHistory: string[];
}

export type Page = 'home' | 'patients' | 'about';
