import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AttendanceTableComponent } from './attendance-table.component';

describe('AttendanceTable', () => {
  let component: AttendanceTableComponent;
  let fixture: ComponentFixture<AttendanceTableComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AttendanceTableComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(AttendanceTableComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
