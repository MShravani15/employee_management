
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';
import { Employee } from '../models/employee.model';

export interface EmployeeFiles {
  photo?: File;
  resume?: File;
  certificates?: File[];
}

@Injectable({ providedIn: 'root' })
export class EmployeeService {
  constructor(private api: ApiService) {}

  /** Build multipart payload: 'employee' JSON part + optional files. */
  private toFormData(employee: Partial<Employee>, files?: EmployeeFiles): FormData {
    const fd = new FormData();
    // IMPORTANT: the part name MUST be 'employee' and content-type MUST be application/json
    fd.append('employee', new Blob([JSON.stringify(employee)], { type: 'application/json' }));

    if (files?.photo) fd.append('photo', files.photo);
    if (files?.resume) fd.append('resume', files.resume);
    if (files?.certificates) {
      files.certificates.forEach(f => fd.append('certificates', f, f.name));
    }
    return fd;
  }

  getAll(): Observable<Employee[]> {
    return this.api.get<Employee[]>('/employees');
  }

  getById(id: string): Observable<Employee> {
    return this.api.get<Employee>(`/employees/${id}`);
  }

  create(employee: Partial<Employee>, files?: EmployeeFiles): Observable<Employee> {
    const payload = { ...employee };
    // If no id was entered, let backend generate
    if (!(payload as any).id || String((payload as any).id).trim() === '') {
      delete (payload as any).id;
    }
    return this.api.post<Employee>('/employees', this.toFormData(payload, files));
  }

  update(id: string, employee: Partial<Employee>, files?: EmployeeFiles): Observable<Employee> {
    // ALWAYS send multipart for update to align with Spring @RequestPart
    return this.api.put<Employee>(`/employees/${id}`, this.toFormData(employee, files));
  }

  delete(id: string) {
    return this.api.delete<void>(`/employees/${id}`);
  }
}