// import { Component, OnInit } from '@angular/core';
// import { Employee } from '../../../../core/models/employee.model';
// import { EmployeeService } from '../../../../core/services/employee.service';
// import { AttendanceService } from '../../../../core/services/attendance.service';
// import { TodayAttendanceStatus } from '../../../../core/models/attendance.model';
// import { minutesToHHMM } from '../../../../core/utils/date-utils';
// import { Router } from '@angular/router';

// interface RowModel {
//   employee: Employee;
//   status?: TodayAttendanceStatus;
// }

// @Component({
//   selector: 'app-attendance-table',
//   standalone: false,
//   templateUrl: './attendance-table.component.html',
//   styleUrls: ['./attendance-table.component.scss']
// })
// export class AttendanceTableComponent implements OnInit {
//   rows: RowModel[] = [];
//   loading = false;
//   error?: string;

//   constructor(
//     private employeeSvc: EmployeeService,
//     private attendanceSvc: AttendanceService,
//     private router: Router
//   ) {}

//   ngOnInit(): void {
//     this.load();
//   }

//   load() {
//     this.loading = true;
//     this.employeeSvc.getAll().subscribe({
//       next: (employees) => {
//         this.attendanceSvc.getTodayStatuses().subscribe({
//           next: (statuses) => {
//             const map = new Map(statuses.map(s => [s.employeeId, s]));
//             this.rows = (employees || []).map(e => ({ employee: e, status: map.get(e.id) }));
//             this.loading = false;
//           },
//           error: () => {
//             this.error = 'Failed to load attendance';
//             this.loading = false;
//           }
//         });
//       },
//       error: () => {
//         this.error = 'Failed to load employees';
//         this.loading = false;
//       }
//     });
//   }

//   canCheckIn(r: RowModel): boolean {
//     // allowed if no checkIn recorded for today
//     return !r.status?.checkIn;
//   }

//   canCheckOut(r: RowModel): boolean {
//     // allowed if checkIn exists but no checkOut yet
//     return !!r.status?.checkIn && !r.status?.checkOut;
//   }

//   checkIn(r: RowModel) {
//     this.attendanceSvc.checkIn(r.employee.id).subscribe({
//       next: (s) => { r.status = s; },
//       error: () => alert('Check-In failed')
//     });
//   }

//   checkOut(r: RowModel) {
//     this.attendanceSvc.checkOut(r.employee.id).subscribe({
//       next: (s) => { r.status = s; },
//       error: () => alert('Check-Out failed')
//     });
//   }

//   duration(r: RowModel): string {
//     return minutesToHHMM(r.status?.durationMinutes);
//   }

//   viewCalendar(r: RowModel) {
//     this.router.navigate(['/attendance', r.employee.id, 'calendar']);
//   }
// }


import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { Employee } from '../../../../core/models/employee.model';
import { EmployeeService } from '../../../../core/services/employee.service';
import { AttendanceService } from '../../../../core/services/attendance.service';
import { TodayAttendanceStatus } from '../../../../core/models/attendance.model';
import { minutesToHHMM } from '../../../../core/utils/date-utils';
import { Router } from '@angular/router';
import { HttpErrorResponse } from '@angular/common/http';

interface RowModel {
  employee: Employee;
  status?: TodayAttendanceStatus;
}

@Component({
  selector: 'app-attendance-table',
  standalone: false,
  templateUrl: './attendance-table.component.html',
  styleUrls: ['./attendance-table.component.scss']
})
export class AttendanceTableComponent implements OnInit {
  rows: RowModel[] = [];
  loading = false;
  error?: string;

  constructor(
    private employeeSvc: EmployeeService,
    private attendanceSvc: AttendanceService,
    private router: Router,
    private cdr: ChangeDetectorRef   // ✅ add ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.load();
  }

  load() {
    this.loading = true;
    this.error = undefined;
    this.cdr.markForCheck(); // update spinner state immediately

    this.employeeSvc.getAll().subscribe({
      next: (employees) => {
        this.attendanceSvc.getTodayStatuses().subscribe({
          next: (statuses) => {
            const map = new Map(statuses.map(s => [s.employeeId, s]));
            this.rows = (employees || []).map(e => ({ employee: e, status: map.get(e.id) }));
            this.loading = false;
            this.cdr.markForCheck(); // ✅ force UI refresh after data load
          },
          error: (err: HttpErrorResponse) => {
            if (err.status === 0) {
              this.error = 'Cannot connect to backend API at http://localhost:8080. Start backend server or update apiBaseUrl.';
            } else {
              this.error = err.error?.message || 'Failed to load attendance';
            }
            this.loading = false;
            this.cdr.markForCheck();
          }
        });
      },
      error: (err: HttpErrorResponse) => {
        if (err.status === 0) {
          this.error = 'Cannot connect to backend API at http://localhost:8080. Start backend server or update apiBaseUrl.';
        } else {
          this.error = err.error?.message || 'Failed to load employees';
        }
        this.loading = false;
        this.cdr.markForCheck();
      }
    });
  }

  canCheckIn(r: RowModel): boolean {
    // allowed if no checkIn recorded for today
    return !r.status?.checkIn;
  }

  canCheckOut(r: RowModel): boolean {
    // allowed if checkIn exists but no checkOut yet
    return !!r.status?.checkIn && !r.status?.checkOut;
  }

  checkIn(r: RowModel) {
    this.attendanceSvc.checkIn(r.employee.id).subscribe({
      next: (s) => {
        r.status = s;
        this.cdr.markForCheck();  // ✅ reflect the new status immediately
      },
      error: () => alert('Check-In failed')
    });
  }

  checkOut(r: RowModel) {
    this.attendanceSvc.checkOut(r.employee.id).subscribe({
      next: (s) => {
        r.status = s;
        this.cdr.markForCheck();  // ✅ reflect the new status immediately
      },
      error: () => alert('Check-Out failed')
    });
  }

  duration(r: RowModel): string {
    return minutesToHHMM(r.status?.durationMinutes);
  }

  viewCalendar(r: RowModel) {
    this.router.navigate(['/attendance', r.employee.id, 'calendar']);
  }
}