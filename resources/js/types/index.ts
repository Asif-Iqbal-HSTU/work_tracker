export type * from './auth';
export type * from './navigation';
export type * from './ui';

export interface Company {
    id: number;
    name: string;
    user_id: number;
    created_at: string;
    updated_at: string;
}

export interface SharedData {
    name: string;
    auth: {
        user: any;
    };
    companies: Company[];
    activeCompany: Company | null;
    sidebarOpen: boolean;
    [key: string]: any;
}
