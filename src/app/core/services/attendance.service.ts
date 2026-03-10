import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';
import { AttendanceMonth, TodayAttendanceStatus } from '../models/attendance.model';

@Injectable({ providedIn: 'root' })
export class AttendanceService {
  constructor(private api: ApiService) {}

  getTodayStatuses(): Observable<TodayAttendanceStatus[]> {
    return this.api.get<TodayAttendanceStatus[]>('/attendance/today');
  }

  checkIn(employeeId: string): Observable<TodayAttendanceStatus> {
    return this.api.post<TodayAttendanceStatus>(`/attendance/${employeeId}/check-in`, null);
  }

  checkOut(employeeId: string): Observable<TodayAttendanceStatus> {
    return this.api.post<TodayAttendanceStatus>(`/attendance/${employeeId}/check-out`, null);
  }

  getMonth(employeeId: string, year: number, month: number): Observable<AttendanceMonth> {
    return this.api.get<AttendanceMonth>(`/attendance/${employeeId}`, { year, month });
  }
}