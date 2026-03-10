// import { Component, OnInit, inject } from '@angular/core';
// import { Employee } from '../../../../core/models/employee.model';
// import { EmployeeService } from '../../../../core/services/employee.service';
// import { FormBuilder } from '@angular/forms';
// import { paginate } from '../../../../core/utils/pagination';
// import { Router } from '@angular/router';
// import { HttpErrorResponse } from '@angular/common/http';

// @Component({
//   selector: 'app-employee-list',
//   standalone: false,
//   templateUrl: './employee-list.component.html',
//   styleUrls: ['./employee-list.component.scss']
// })
// export class EmployeeListComponent implements OnInit {
//   employees: Employee[] = [];
//   filtered: Employee[] = [];
//   pageItems: Employee[] = [];

//   pageIndex = 0;
//   pageSize = 10;
//   loading = false;
//   error?: string;

//   private readonly fb = inject(FormBuilder);

//   filters = this.fb.group({
//     search: [''],            // by name (contains)
//     department: [''],
//     employeeId: [''],
//     minSalary: [''],
//     maxSalary: ['']
//   });

//   constructor(
//     private employeeSvc: EmployeeService,
//     private router: Router
//   ) {}

//   ngOnInit(): void {
//     this.fetch();
//     this.filters.valueChanges.subscribe(() => {
//       this.applyFilters();
//       this.updatePage();
//     });
//   }

//   fetch() {
//     this.loading = true;
//     this.employeeSvc.getAll().subscribe({
//       next: (res) => {
//         this.employees = res ?? [];
//         this.applyFilters();
//         this.updatePage();
//         this.loading = false;
//       },
//       error: (err: HttpErrorResponse) => {
//         if (err.status === 0) {
//           this.error = 'Cannot connect to backend API at http://localhost:8080. Start backend server or update apiBaseUrl.';
//         } else {
//           this.error = err.error?.message || 'Failed to load employees';
//         }
//         this.loading = false;
//       }
//     });
//   }

//   applyFilters() {
//     const { search, department, employeeId, minSalary, maxSalary } = this.filters.value;

//     this.filtered = this.employees.filter(e => {
//       const id = String(e?.id ?? '');
//       const dept = String(e?.department ?? '').toLowerCase();
//       const name = String(e?.name ?? '').toLowerCase();
//       const salary = Number(e?.salary ?? 0);

//       const matchId = employeeId ? id.includes(String(employeeId)) : true;
//       const matchDept = department ? dept.includes(String(department).toLowerCase()) : true;
//       const matchName = search ? name.includes(String(search).toLowerCase()) : true;

//       const min = minSalary ? Number(minSalary) : undefined;
//       const max = maxSalary ? Number(maxSalary) : undefined;
//       const matchSalary = (min == null || salary >= min) && (max == null || salary <= max);

//       return matchId && matchDept && matchName && matchSalary;
//     });

//     // Reset to first page on filter change
//     this.pageIndex = 0;
//   }

//   updatePage() {
//     this.pageItems = paginate(this.filtered, this.pageIndex, this.pageSize);
//   }

//   onPageChange(e: { pageIndex: number }) {
//     this.pageIndex = e.pageIndex;
//     this.updatePage();
//   }

//   addEmployee() {
//     this.router.navigate(['/employees/add']);
//   }

//   editEmployee(id: string) {
//     this.router.navigate(['/employees', id, 'edit']);
//   }

//   deleteEmployee(id: string) {
//     if (!confirm('Delete this employee?')) return;
//     this.employeeSvc.delete(id).subscribe({
//       next: () => this.fetch(),
//       error: () => alert('Delete failed')
//     });
//   }

//   photoUrl(e: Employee): string {
//     return e.photoUrl || 'assets/avatar-placeholder.png';
//   }
// }



// // import { Component, OnInit, ChangeDetectorRef, inject } from '@angular/core';
// // import { Employee } from '../../../../core/models/employee.model';
// // import { EmployeeService } from '../../../../core/services/employee.service';
// // import { FormBuilder } from '@angular/forms';
// // import { paginate } from '../../../../core/utils/pagination';
// // import { Router } from '@angular/router';

// // @Component({
// //   selector: 'app-employee-list',
// //   standalone: false,
// //   templateUrl: './employee-list.component.html',
// //   styleUrls: ['./employee-list.component.scss']
// // })
// // export class EmployeeListComponent implements OnInit {
// //   employees: Employee[] = [];
// //   filtered: Employee[] = [];
// //   pageItems: Employee[] = [];

// //   pageIndex = 0;
// //   pageSize = 10;
// //   loading = false;
// //   error?: string;

// //   private readonly fb = inject(FormBuilder);

// //   // ⬇️ Add ChangeDetectorRef
// //   constructor(
// //     private employeeSvc: EmployeeService,
// //     private router: Router,
// //     private cdr: ChangeDetectorRef
// //   ) {}

// //   filters = this.fb.group({
// //     search: [''],
// //     department: [''],
// //     employeeId: [''],
// //     minSalary: [''],
// //     maxSalary: ['']
// //   });

// //   ngOnInit(): void {
// //     this.fetch();

// //     this.filters.valueChanges.subscribe(() => {
// //       this.applyFilters();
// //       this.updatePage();
// //       this.cdr.markForCheck();   // 🔥 Forces UI update after filter change
// //     });
// //   }

// //   fetch() {
// //     this.loading = true;
// //     this.cdr.markForCheck(); // UI updates immediately

// //     this.employeeSvc.getAll().subscribe({
// //       next: (res) => {
// //         this.employees = res ?? [];
// //         this.applyFilters();
// //         this.updatePage();
// //         this.loading = false;

// //         this.cdr.markForCheck();  // 🔥 FIX — DOM updates immediately
// //       },
// //       error: () => {
// //         this.error = 'Failed to load employees';
// //         this.loading = false;
// //         this.cdr.markForCheck();  // 🔥 Update UI even when error
// //       }
// //     });
// //   }

// //   applyFilters() {
// //     const { search, department, employeeId, minSalary, maxSalary } = this.filters.value;

// //     this.filtered = this.employees.filter(e => {
// //       const matchId = employeeId ? String(e.id).includes(String(employeeId)) : true;
// //       const matchDept = department ? e.department.toLowerCase().includes(department.toLowerCase()) : true;
// //       const matchName = search ? e.name.toLowerCase().includes(search.toLowerCase()) : true;

// //       const min = minSalary ? Number(minSalary) : undefined;
// //       const max = maxSalary ? Number(maxSalary) : undefined;
// //       const matchSalary = (min == null || e.salary >= min) && (max == null || e.salary <= max);

// //       return matchId && matchDept && matchName && matchSalary;
// //     });

// //     this.pageIndex = 0;
// //   }

// //   updatePage() {
// //     this.pageItems = paginate(this.filtered, this.pageIndex, this.pageSize);
// //   }

// //   onPageChange(e: { pageIndex: number }) {
// //     this.pageIndex = e.pageIndex;
// //     this.updatePage();
// //     this.cdr.markForCheck();   // 🔥 Update UI for pagination changes
// //   }

// //   addEmployee() {
// //     this.router.navigate(['/employees/add']);
// //   }

// //   editEmployee(id: string) {
// //     this.router.navigate(['/employees', id, 'edit']);
// //   }

// //   deleteEmployee(id: string) {
// //     if (!confirm('Delete this employee?')) return;
// //     this.employeeSvc.delete(id).subscribe({
// //       next: () => {
// //         this.fetch();
// //         this.cdr.markForCheck(); // 🔥 Reflect deletion immediately
// //       },
// //       error: () => alert('Delete failed')
// //     });
// //   }

// //   photoUrl(e: Employee): string {
// //     return e.photoUrl || 'assets/avatar-placeholder.png';
// //   }
// // }


import { Component, OnInit, ChangeDetectorRef, inject } from '@angular/core';
import { Employee } from '../../../../core/models/employee.model';
import { EmployeeService } from '../../../../core/services/employee.service';
import { FormBuilder } from '@angular/forms';
import { paginate } from '../../../../core/utils/pagination';
import { Router } from '@angular/router';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
  selector: 'app-employee-list',
  standalone: false,
  templateUrl: './employee-list.component.html',
  styleUrls: ['./employee-list.component.scss']
})
export class EmployeeListComponent implements OnInit {
  employees: Employee[] = [];
  filtered: Employee[] = [];
  pageItems: Employee[] = [];

  pageIndex = 0;
  pageSize = 10;
  loading = false;
  error?: string;

  private readonly fb = inject(FormBuilder);

  filters = this.fb.group({
    search: [''],            // by name (contains)
    department: [''],
    employeeId: [''],
    minSalary: [''],
    maxSalary: ['']
  });

  constructor(
    private employeeSvc: EmployeeService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    // 1) Load data
    this.fetch();

    // 2) React to filter changes
    this.filters.valueChanges.subscribe(() => {
      this.applyFilters();
      this.updatePage();
      this.cdr.markForCheck(); // ensure UI updates
    });

    // 3) Fire one initial render cycle so the table shows even before typing
    // (runs after current tick to avoid ExpressionChangedAfterItHasBeenChecked)
    setTimeout(() => {
      this.applyFilters();
      this.updatePage();
      this.cdr.markForCheck();
    }, 0);
  }

  fetch() {
    this.loading = true;
    this.error = undefined;
    this.cdr.markForCheck();

    this.employeeSvc.getAll().subscribe({
      next: (res) => {
        this.employees = res ?? [];
        // Immediately compute current page and show it
        this.applyFilters();
        this.updatePage();
        this.loading = false;
        this.cdr.markForCheck();
      },
      error: (err: HttpErrorResponse) => {
        if (err.status === 0) {
          this.error = 'Cannot connect to backend API at http://localhost:8080. Start the backend or update apiBaseUrl.';
        } else {
          this.error = err.error?.message || 'Failed to load employees';
        }
        this.loading = false;
        this.cdr.markForCheck();
      }
    });
  }

  applyFilters() {
    const { search, department, employeeId, minSalary, maxSalary } = this.filters.value;

    this.filtered = (this.employees || []).filter(e => {
      const id = String(e?.id ?? '');
      const dept = String(e?.department ?? '').toLowerCase();
      const name = String(e?.name ?? '').toLowerCase();
      const salary = Number(e?.salary ?? 0);

      const matchId = employeeId ? id.includes(String(employeeId)) : true;
      const matchDept = department ? dept.includes(String(department).toLowerCase()) : true;
      const matchName = search ? name.includes(String(search).toLowerCase()) : true;

      const min = (minSalary !== null && minSalary !== undefined && String(minSalary) !== '') ? Number(minSalary) : undefined;
      const max = (maxSalary !== null && maxSalary !== undefined && String(maxSalary) !== '') ? Number(maxSalary) : undefined;
      const matchSalary = (min == null || salary >= min) && (max == null || salary <= max);

      return matchId && matchDept && matchName && matchSalary;
    });

    // Reset to first page on filter change
    this.pageIndex = 0;
  }

  updatePage() {
    this.pageItems = paginate(this.filtered, this.pageIndex, this.pageSize);
  }

  onPageChange(e: { pageIndex: number }) {
    this.pageIndex = e.pageIndex;
    this.updatePage();
    this.cdr.markForCheck();
  }

  addEmployee() {
    this.router.navigate(['/employees/add']);
  }

  editEmployee(id: string) {
    this.router.navigate(['/employees', id, 'edit']);
  }

  deleteEmployee(id: string) {
    if (!confirm('Delete this employee?')) return;
    this.employeeSvc.delete(id).subscribe({
      next: () => {
        // Refresh the list and reflect immediately
        this.fetch();
        this.cdr.markForCheck();
      },
      error: () => alert('Delete failed')
    });
  }

  photoUrl(e: Employee): string {
    return e.photoUrl || 'assets/avatar-placeholder.png';
  }
}