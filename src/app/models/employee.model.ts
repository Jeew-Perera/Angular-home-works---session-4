export interface Employee{
    id: number;
    fullName: string;
    email: string;
    age: number | null;
    department: string;
}

export interface EmployeeFormData{
    fullName: string;
    email:string;
    confirmEmail: string;
    age: number | null;
    department: string;
    acceptTerms: boolean;
}

export function emptyEmployeeForm() : EmployeeFormData{
    return {
        fullName: '', email: '', confirmEmail:'',
        age: null,
        department:'', 
        acceptTerms: false
    }
}