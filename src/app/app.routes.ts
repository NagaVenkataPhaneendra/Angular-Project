import { Routes } from '@angular/router';
import { LoginComponent } from './components/login/login.component';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { AddEmployeeComponent } from './components/add-employee/add-employee.component';
import { UpdateEmployeeComponent } from './components/update-employee/update-employee.component';
import { DeleteEmployeeComponent } from './components/delete-employee/delete-employee.component';
import { ViewAllEmployeesComponent } from './components/view-all-employees/view-all-employees.component';
import { GetEmployeeComponent } from './components/get-employee/get-employee.component';
//import { MyDetailsComponent } from './components/my-details/my-details.component';
import { AuthGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: '', component: LoginComponent },
  {
    path: 'dashboard',
    component: DashboardComponent,
    canActivate: [AuthGuard],
    children: [
      { path: 'add', component: AddEmployeeComponent, canActivate: [AuthGuard] },
      { path: 'update/:id', component: UpdateEmployeeComponent, canActivate: [AuthGuard] },
      { path: 'delete/:id', component: DeleteEmployeeComponent, canActivate: [AuthGuard] },
      { path: 'getall', component: ViewAllEmployeesComponent, canActivate: [AuthGuard] },
      { path: 'getbyid/:id', component: GetEmployeeComponent, canActivate: [AuthGuard] },
      //{ path: 'mydetails', component: MyDetailsComponent, canActivate: [AuthGuard] }
    ]
  },
  { path: '**', redirectTo: '' }
];
