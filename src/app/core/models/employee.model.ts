export interface Employee {
  id: string;                 
  name: string;
  department: string;
  role: string;               
  salary: number;
  email: string;
  phone: string;
  address: string;

 
  photoUrl?: string;          
  resumeUrl?: string;         
  certificateUrls?: string[]; 
}