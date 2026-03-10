// // import { Component, OnInit } from '@angular/core';
// // import { AttendanceService } from '../../../../core/services/attendance.service';
// // import { ActivatedRoute } from '@angular/router';
// // import { AttendanceDay, AttendanceMonth } from '../../../../core/models/attendance.model';
// // import { daysInMonth, monthLabel, toIsoDate } from '../../../../core/utils/date-utils';

// // @Component({
// //   selector: 'app-attendance-calendar',
// //   standalone: false,
// //   templateUrl: './attendance-calendar.component.html',
// //   styleUrls: ['./attendance-calendar.component.scss']
// // })
// // export class AttendanceCalendarComponent implements OnInit {
// //   employeeId!: string;
// //   year!: number;
// //   month!: number; // 1-12

// //   data?: AttendanceMonth;
// //   days: (AttendanceDay | null)[] = []; // padded for calendar grid
// //   loading = false;
// //   error?: string;

// //   constructor(private attendanceSvc: AttendanceService, private route: ActivatedRoute) {}

// //   private localDateKey(year: number, month: number, day: number): string {
// //     return `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
// //   }

// //   private datePartFromIso(iso?: string): string | undefined {
// //     if (!iso) return undefined;
// //     const parsed = new Date(iso);
// //     if (!Number.isNaN(parsed.getTime())) {
// //       return toIsoDate(parsed);
// //     }
// //     return iso.slice(0, 10);
// //   }

// //   private normalizeDateString(value?: string): string | undefined {
// //     if (!value) return undefined;
// //     if (/^\d{4}-\d{2}-\d{2}$/.test(value)) {
// //       return value;
// //     }
// //     return this.datePartFromIso(value);
// //   }

// //   private normalizedDayKey(day: AttendanceDay): string {
// //     // Prefer timestamp-derived date when available because backend "date"
// //     // can be off by timezone/month indexing in some implementations.
// //     return this.datePartFromIso(day.checkIn)
// //       || this.datePartFromIso(day.checkOut)
// //       || this.normalizeDateString(day.date)
// //       || day.date;
// //   }

// //   ngOnInit(): void {
// //     this.employeeId = this.route.snapshot.paramMap.get('id')!;
// //     const now = new Date();
// //     this.year = now.getFullYear();
// //     this.month = now.getMonth() + 1;
// //     this.load();
// //   }

// //   load() {
// //     this.loading = true;
// //     this.attendanceSvc.getMonth(this.employeeId, this.year, this.month).subscribe({
// //       next: (res) => {
// //         this.data = res;
// //         this.buildGrid();
// //         this.loading = false;
// //       },
// //       error: () => {
// //         this.error = 'Failed to load attendance history';
// //         this.loading = false;
// //       }
// //     });
// //   }

// //   buildGrid() {
// //     const totalDays = daysInMonth(this.year, this.month);
// //     const firstDay = new Date(this.year, this.month - 1, 1);
// //     const startDow = firstDay.getDay(); // 0=Sun
// //     const arr: (AttendanceDay | null)[] = [];

// //     // Left padding with nulls
// //     for (let i = 0; i < startDow; i++) arr.push(null);

// //     // Days of month
// //     const monthPrefix = `${this.year}-${String(this.month).padStart(2, '0')}-`;
// //     const daysMap = new Map<string, AttendanceDay>();

// //     (this.data?.days || []).forEach((d) => {
// //       const normalizedKey = this.normalizedDayKey(d);
// //       if (normalizedKey.startsWith(monthPrefix)) {
// //         daysMap.set(normalizedKey, { ...d, date: normalizedKey });
// //       }
// //     });

// //     for (let day = 1; day <= totalDays; day++) {
// //       const dateStr = this.localDateKey(this.year, this.month, day);
// //       arr.push(daysMap.get(dateStr) || { date: dateStr });
// //     }

// //     // Right padding to keep full calendar rows.
// //     while (arr.length % 7 !== 0) {
// //       arr.push(null);
// //     }

// //     this.days = arr;
// //   }

// //   title(): string {
// //     return monthLabel(this.year, this.month);
// //   }

// //   prevMonth() {
// //     if (this.month === 1) { this.month = 12; this.year--; }
// //     else { this.month--; }
// //     this.load();
// //   }

// //   nextMonth() {
// //     if (this.month === 12) { this.month = 1; this.year++; }
// //     else { this.month++; }
// //     this.load();
// //   }

// //   isPresent(d?: AttendanceDay | null): boolean {
// //     if (!d?.checkIn) return false;
// //     const checkInDate = this.datePartFromIso(d.checkIn);
// //     return checkInDate === d.date;
// //   }

// //   dayOfMonth(d?: AttendanceDay | null): number | '' {
// //     if (!d) return '';
// //     return Number(d.date.slice(8, 10));
// //   }
// // }


// import { Component, OnInit } from '@angular/core';
// import { AttendanceService } from '../../../../core/services/attendance.service';
// import { ActivatedRoute } from '@angular/router';
// import { AttendanceDay, AttendanceMonth } from '../../../../core/models/attendance.model';
// import { daysInMonth, monthLabel, formatYMD, dayFromYMD } from '../../../../core/utils/date-utils';

// @Component({
//   selector: 'app-attendance-calendar',
//   standalone: false,
//   templateUrl: './attendance-calendar.component.html',
//   styleUrls: ['./attendance-calendar.component.scss']
// })
// export class AttendanceCalendarComponent implements OnInit {
//   employeeId!: string;
//   year!: number;
//   month!: number; // 1-12

//   data?: AttendanceMonth;
//   days: (AttendanceDay | null)[] = [];
//   loading = false;
//   error?: string;

//   ngOnInit(): void {
//     this.employeeId = this.route.snapshot.paramMap.get('id')!;
//     const now = new Date();
//     this.year = now.getFullYear();
//     this.month = now.getMonth() + 1;
//     this.load();
//   }

//   constructor(private attendanceSvc: AttendanceService, private route: ActivatedRoute) {}

//   load() {
//     this.loading = true;
//     this.error = undefined;

//     this.attendanceSvc.getMonth(this.employeeId, this.year, this.month).subscribe({
//       next: (res) => {
//         this.data = res;
//         this.buildGrid();
//         this.loading = false;
//       },
//       error: () => {
//         this.error = 'Failed to load attendance history';
//         this.loading = false;
//       }
//     });
//   }

//   buildGrid() {
//     const totalDays = daysInMonth(this.year, this.month);

//     // Day-of-week for the 1st of the selected month (0=Sun..6=Sat), using local time.
//     const startDow = new Date(this.year, this.month - 1, 1).getDay();

//     const arr: (AttendanceDay | null)[] = [];
//     for (let i = 0; i < startDow; i++) arr.push(null);

//     // Map server records by exact 'YYYY-MM-DD'
//     const daysMap = new Map<string, AttendanceDay>((this.data?.days ?? []).map(d => [d.date, d]));

//     for (let day = 1; day <= totalDays; day++) {
//       const ymd = formatYMD(this.year, this.month, day);
//       arr.push(daysMap.get(ymd) ?? { date: ymd });
//     }

//     this.days = arr;
//   }

//   title(): string {
//     return monthLabel(this.year, this.month);
//   }

//   prevMonth() {
//     if (this.month === 1) { this.month = 12; this.year--; }
//     else { this.month--; }
//     this.load();
//   }

//   nextMonth() {
//     if (this.month === 12) { this.month = 1; this.year++; }
//     else { this.month++; }
//     this.load();
//   }

//   // Present when both checkIn and checkOut exist for that day
//   isPresent(d?: AttendanceDay | null): boolean {
//     return !!(d && d.checkIn && d.checkOut);
//   }

//   // Use string slicing for DD to avoid Date parsing issues
//   dayNumber(d?: AttendanceDay | null): string {
//     return d ? String(dayFromYMD(d.date)) : '';
//   }
// }


import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { AttendanceService } from '../../../../core/services/attendance.service';
import { ActivatedRoute } from '@angular/router';
import { AttendanceDay, AttendanceMonth } from '../../../../core/models/attendance.model';
import {
  daysInMonth,
  monthLabel,
  formatYMD,
  dayFromYMD,
  startDow
} from '../../../../core/utils/date-utils';

@Component({
  selector: 'app-attendance-calendar',
  standalone: false,
  templateUrl: './attendance-calendar.component.html',
  styleUrls: ['./attendance-calendar.component.scss']
})
export class AttendanceCalendarComponent implements OnInit {
  employeeId!: string;
  year!: number;   // e.g., 2026
  month!: number;  // 1..12

  data?: AttendanceMonth;
  days: (AttendanceDay | null)[] = []; // grid cells (null for leading/trailing blanks)
  loading = false;
  error?: string;

  constructor(
    private attendanceSvc: AttendanceService,
    private route: ActivatedRoute,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.employeeId = this.route.snapshot.paramMap.get('id')!;
    const now = new Date();
    this.year = now.getFullYear();
    this.month = now.getMonth() + 1;
    this.load();
  }

  /** Normalize any incoming date/time to 'YYYY-MM-DD' (string-only, no UTC). */
  private normalizeYMD(value?: string): string | undefined {
    if (!value) return undefined;
    // If already 'YYYY-MM-DD'
    if (/^\d{4}-\d{2}-\d{2}$/.test(value)) return value;
    // If ISO-like 'YYYY-MM-DDThh:mm:ss...' just slice first 10
    if (value.length >= 10 && /^\d{4}-\d{2}-\d{2}/.test(value)) return value.slice(0, 10);
    return undefined;
  }

  /** Choose the best key for a day: prefer checkIn/checkOut date parts, else 'date' field. */
  private dayKeyFromRecord(d: AttendanceDay): string | undefined {
    return (
      this.normalizeYMD(d.checkIn) ||
      this.normalizeYMD(d.checkOut) ||
      this.normalizeYMD(d.date)
    );
  }

  load() {
    this.loading = true;
    this.error = undefined;
    this.cdr.markForCheck();

    this.attendanceSvc.getMonth(this.employeeId, this.year, this.month).subscribe({
      next: (res) => {
        this.data = res;
        this.buildGrid();
        this.loading = false;
        this.cdr.markForCheck();
      },
      error: () => {
        this.error = 'Failed to load attendance history';
        this.loading = false;
        this.cdr.markForCheck();
      }
    });
  }

  buildGrid() {
    const totalDays = daysInMonth(this.year, this.month);
    const firstDow = startDow(this.year, this.month); // 0=Sun..6=Sat

    const arr: (AttendanceDay | null)[] = [];
    // leading blanks
    for (let i = 0; i < firstDow; i++) arr.push(null);

    // Build a map of the current month’s attendance by exact 'YYYY-MM-DD'
    const mm = String(this.month).padStart(2, '0');
    const monthPrefix = `${this.year}-${mm}-`;

    const map = new Map<string, AttendanceDay>();
    (this.data?.days ?? []).forEach((d) => {
      const key = this.dayKeyFromRecord(d);
      if (key && key.startsWith(monthPrefix)) {
        // store normalized date into record to avoid downstream confusion
        map.set(key, { ...d, date: key });
      }
    });

    // cells for each day
    for (let day = 1; day <= totalDays; day++) {
      const ymd = formatYMD(this.year, this.month, day);
      arr.push(map.get(ymd) ?? { date: ymd });
    }

    // trailing blanks to complete weeks
    while (arr.length % 7 !== 0) arr.push(null);

    this.days = arr;
  }

  title(): string {
    return monthLabel(this.year, this.month);
  }

  prevMonth() {
    if (this.month === 1) {
      this.year -= 1;
      this.month = 12;
    } else {
      this.month -= 1;
    }
    this.load();
  }

  nextMonth() {
    if (this.month === 12) {
      this.year += 1;
      this.month = 1;
    } else {
      this.month += 1;
    }
    this.load();
  }

  /** Present if both checkIn and checkOut exist for the cell’s date. */
  isPresent(d?: AttendanceDay | null): boolean {
    return !!(d && d.checkIn && d.checkOut);
  }

  /** Render day number without Date parsing (avoids timezone issues). */
  dayNumber(d?: AttendanceDay | null): string {
    return d ? String(dayFromYMD(d.date)) : '';
  }
}