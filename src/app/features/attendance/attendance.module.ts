import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { AttendanceRoutingModule } from './attendance-routing.module';
import { AttendanceTableComponent } from './components/attendance-table/attendance-table.component';
import { AttendanceCalendarComponent } from './components/attendance-calendar/attendance-calendar.component';

@NgModule({
  declarations: [
    AttendanceTableComponent,
    AttendanceCalendarComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    AttendanceRoutingModule
  ]
})
export class AttendanceModule {}