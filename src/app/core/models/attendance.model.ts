export interface TodayAttendanceStatus {
  employeeId: string;
  checkIn?: string;          
  checkOut?: string;         
  durationMinutes?: number;  
}

export interface AttendanceDay {
  date: string;              
  checkIn?: string;         
  checkOut?: string;         
  durationMinutes?: number;
}

export interface AttendanceMonth {
  employeeId: string;
  year: number;
  month: number;             
  days: AttendanceDay[];
}