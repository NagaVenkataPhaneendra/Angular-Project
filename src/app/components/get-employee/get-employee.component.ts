import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, ActivatedRoute, Router } from '@angular/router';
import { EmployeeService } from '../../services/employee.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-get-employee',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './get-employee.component.html',
  styleUrls: ['./get-employee.component.css']
})
export class GetEmployeeComponent implements OnInit, OnDestroy {
  employee: any = null;
  empId: number | null = null;
  loading = false;
  errorMessage = '';
  private routeSub?: Subscription;

  constructor(
    private employeeService: EmployeeService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    // ✅ Subscribe to parameter changes (fix refresh issue)
    this.routeSub = this.route.paramMap.subscribe(params => {
      const idParam = params.get('id');
      this.empId = idParam ? +idParam : null;

      if (!this.empId) {
        this.errorMessage = 'No employee ID provided.';
        this.employee = null;
        return;
      }

      this.loadEmployee(this.empId);
    });
  }

  loadEmployee(id: number): void {
    this.loading = true;
    this.errorMessage = '';

    this.employeeService.getEmployeeById(id).subscribe({
      next: (res) => {
        if (res.dateOfBirth)
          res.dateOfBirth = new Date(res.dateOfBirth).toISOString().substring(0, 10);
        if (res.dateOfJoin)
          res.dateOfJoin = new Date(res.dateOfJoin).toISOString().substring(0, 10);

        // ✅ Calculate Age & Experience
        res.age = Number(this.calculateAge(res.dateOfBirth)); // ensure number
        res.experience = Number(this.calculateExperience(res.dateOfJoin));

        this.employee = res;
        this.loading = false;
      },
      error: (err) => {
        console.error(err);
        this.errorMessage = 'Failed to load employee details.';
        this.loading = false;
      }
    });
  }

  calculateAge(dobString: string): number {
    if (!dobString) return 0;
    const dob = new Date(dobString);
    const diff = Date.now() - dob.getTime();
    const ageDt = new Date(diff);
    return Math.abs(ageDt.getUTCFullYear() - 1970);
  }

  calculateExperience(joinDateString: string): number {
  if (!joinDateString) return 0;
  const joinDate = new Date(joinDateString);
  const today = new Date();
  let years = today.getFullYear() - joinDate.getFullYear();
  let months = today.getMonth() - joinDate.getMonth();

  if (months < 0) {
    years--;
  }

  return years;
}

  editEmployee(): void {
    this.router.navigate([`/dashboard/update/${this.empId}`], {
      state: { employee: this.employee }
    });
  }

  deleteEmployee(): void {
    this.router.navigate([`/dashboard/delete/${this.empId}`]);
  }

  ngOnDestroy(): void {
    this.routeSub?.unsubscribe();
  }
}
