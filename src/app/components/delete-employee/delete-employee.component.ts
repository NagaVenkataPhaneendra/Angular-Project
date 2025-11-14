// src/app/components/delete-employee/delete-employee.component.ts
import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { EmployeeService } from '../../services/employee.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-delete-employee',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './delete-employee.component.html',
  styleUrls: ['./delete-employee.component.css']
})
export class DeleteEmployeeComponent implements OnInit, OnDestroy {
  empId: number | null = null;
  message = '';
  errorMessage = '';
  loading = false;
  private paramSub?: Subscription;

  constructor(
    private route: ActivatedRoute,
    public router: Router,
    private employeeService: EmployeeService
  ) {}

  ngOnInit(): void {
    // ✅ Subscribe to route param changes — triggers every time ID changes
    this.paramSub = this.route.paramMap.subscribe(params => {
      const idParam = params.get('id');
      this.empId = idParam ? +idParam : null;

      // Reset previous messages when ID changes
      this.message = '';
      this.errorMessage = '';
      this.loading = false;
    });
  }

  confirmDelete(): void {
    if (this.empId === null) {
      this.errorMessage = 'Employee ID not found.';
      return;
    }

    this.loading = true;
    this.employeeService.deleteEmployee(this.empId).subscribe({
      next: () => {
        this.message = 'Employee deleted successfully!';
        this.loading = false;

        // ✅ Automatically redirect after 1.5s
        setTimeout(() => this.router.navigate(['/dashboard/getall']), 1500);
      },
      error: (err) => {
        console.error('Delete error:', err);
        this.loading = false;
        this.errorMessage =
          err.status === 401
            ? 'Unauthorized. Please login again.'
            : 'Failed to delete employee.';
      }
    });
  }

  ngOnDestroy(): void {
    // ✅ Prevent memory leaks
    this.paramSub?.unsubscribe();
  }
}
