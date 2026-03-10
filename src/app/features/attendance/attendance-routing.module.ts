import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AttendanceTableComponent } from './components/attendance-table/attendance-table.component';
import { AttendanceCalendarComponent } from './components/attendance-calendar/attendance-calendar.component';

const routes: Routes = [
  { path: '', component: AttendanceTableComponent },
  { path: ':id/calendar', component: AttendanceCalendarComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AttendanceRoutingModule {}