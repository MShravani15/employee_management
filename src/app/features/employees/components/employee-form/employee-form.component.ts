
import { Component, OnInit, ChangeDetectorRef, NgZone, inject } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { EmployeeService } from '../../../../core/services/employee.service';
import { ActivatedRoute, Router } from '@angular/router';
import { Employee } from '../../../../core/models/employee.model';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
  selector: 'app-employee-form',
  standalone: false,
  templateUrl: './employee-form.component.html',
  styleUrls: ['./employee-form.component.scss']
})
export class EmployeeFormComponent implements OnInit {
  isEdit = false;
  employeeId?: string;

  photoFile?: File;
  resumeFile?: File;
  certificateFiles: File[] = [];

  loading = false;
  saving = false;
  error?: string;

  private readonly fb = inject(FormBuilder);

  form = this.fb.group({
    id: [''], // optional if backend generates
    name: ['', Validators.required],
    department: ['', Validators.required],
    role: ['', Validators.required],
    salary: [null as number | null, [Validators.required, Validators.min(0)]],
    email: ['', [Validators.required, Validators.email]],
    phone: ['', Validators.required],
    address: ['', Validators.required],
  });

  employee?: Employee;

  constructor(
    private employeeSvc: EmployeeService,
    private route: ActivatedRoute,
    private router: Router,
    private cdr: ChangeDetectorRef,
    private zone: NgZone
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    this.isEdit = !!id;
    if (this.isEdit && id) {
      this.employeeId = id;
      this.loadEmployee(id);
    }
  }

  private run(fn: () => void) {
    // Ensure updates run inside Angular and refresh the view immediately
    this.zone.run(() => {
      fn();
      this.cdr.markForCheck();
    });
  }

  loadEmployee(id: string) {
    this.loading = true;
    this.cdr.markForCheck();

    this.employeeSvc.getById(id).subscribe({
      next: (e) => {
        this.run(() => {
          this.employee = e;
          this.form.patchValue({
            id: e.id,
            name: e.name,
            department: e.department,
            role: e.role,
            salary: e.salary,
            email: e.email,
            phone: e.phone,
            address: e.address
          });
          this.loading = false;
        });
      },
      error: () => {
        this.run(() => {
          this.error = 'Failed to load employee';
          this.loading = false;
        });
      }
    });
  }

  onPhotoChange(ev: Event) {
    const input = ev.target as HTMLInputElement;
    this.photoFile = input.files?.[0] || undefined;
  }
  onResumeChange(ev: Event) {
    const input = ev.target as HTMLInputElement;
    this.resumeFile = input.files?.[0] || undefined;
  }
  onCertificatesChange(ev: Event) {
    const input = ev.target as HTMLInputElement;
    this.certificateFiles = input.files ? Array.from(input.files) : [];
  }

  submit() {
    this.error = undefined;

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.cdr.markForCheck();
      this.error = 'Please fill all required fields correctly.';
      return;
    }

    const val = this.form.value;
    const payload: Partial<Employee> = {
      name: String(val.name),
      department: String(val.department),
      role: String(val.role),
      salary: Number(val.salary),
      email: String(val.email),
      phone: String(val.phone),
      address: String(val.address)
    };

    const idValue = String(val.id || '').trim();
    if (idValue) {
      payload.id = idValue; // backend keeps/overrides as needed
    }

    this.saving = true;
    this.cdr.markForCheck();

    if (this.isEdit && this.employeeId) {
      this.employeeSvc.update(this.employeeId, payload, {
        photo: this.photoFile,
        resume: this.resumeFile,
        certificates: this.certificateFiles
      }).subscribe({
        next: () => {
          this.run(() => {
            this.saving = false;
            this.router.navigate(['/employees']);
          });
        },
        error: (err: HttpErrorResponse) => {
          this.run(() => {
            this.saving = false;
            this.error = err.error?.message || 'Update failed. Please try again.';
          });
        }
      });
    } else {
      this.employeeSvc.create(payload, {
        photo: this.photoFile,
        resume: this.resumeFile,
        certificates: this.certificateFiles
      }).subscribe({
        next: () => {
          this.run(() => {
            this.saving = false;
            this.router.navigate(['/employees']);
          });
        },
        error: (err: HttpErrorResponse) => {
          this.run(() => {
            this.saving = false;
            this.error = err.error?.message || 'Create failed. Please try again.';
          });
        }
      });
    }
  }

  cancel() {
    this.router.navigate(['/employees']);
  }
}