import { Component, OnInit, OnDestroy, ViewChild, TemplateRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { EmployeeService } from '../../services/employee.service';
import { Subscription } from 'rxjs';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-delete-employee',
  standalone: true,
  imports: [CommonModule, RouterModule, MatDialogModule, MatButtonModule],
  templateUrl: './delete-employee.component.html',
  styleUrls: ['./delete-employee.component.css']
})
export class DeleteEmployeeComponent implements OnInit, OnDestroy {
  @ViewChild('confirmDialog') confirmDialog!: TemplateRef<any>;

  empId: number | null = null;
  message = '';
  errorMessage = '';
  loading = false;
  private paramSub?: Subscription;

  constructor(
    private route: ActivatedRoute,
    public router: Router,
    private employeeService: EmployeeService,
    public dialog: MatDialog
  ) {}

  ngOnInit(): void {
    this.paramSub = this.route.paramMap.subscribe(params => {
      const idParam = params.get('id');
      this.empId = idParam ? +idParam : null;
      this.message = '';
      this.errorMessage = '';
      this.loading = false;
    });
  }

  // Open confirmation dialog
  confirmDelete(): void {
    if (this.empId === null) {
      this.errorMessage = 'Employee ID not found.';
      return;
    }
    this.dialog.open(this.confirmDialog, { width: '400px' });
  }

  // Called when user confirms deletion in dialog
  confirmDeleteApproved(): void {
    if (this.empId === null) return;

    this.loading = true; // show spinner in dialog

    this.employeeService.deleteEmployee(this.empId).subscribe({
      next: () => {
        this.loading = false;
        this.message = 'Employee deleted successfully!';
        this.dialog.closeAll();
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
    this.paramSub?.unsubscribe();
  }
}
