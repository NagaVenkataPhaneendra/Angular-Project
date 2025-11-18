import { Component, OnInit, HostBinding } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { RouterModule, Router, ActivatedRoute } from '@angular/router';
import { EmployeeService } from '../../services/employee.service';

// Angular Material Modules
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatIconModule } from '@angular/material/icon';
import { trigger, transition, style, animate } from '@angular/animations';

@Component({
  selector: 'app-update-employee',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterModule,

    // Material
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatProgressSpinnerModule,
    MatSnackBarModule,
    MatIconModule
  ],
  templateUrl: './update-employee.component.html',
  styleUrls: ['./update-employee.component.css'],

  animations: [
    trigger('slideIn', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateY(40px)' }),
        animate('600ms ease-out', style({ opacity: 1, transform: 'translateY(0)' }))
      ])
    ])
  ]
})
export class UpdateEmployeeComponent implements OnInit {

  @HostBinding('class.dark-mode') darkMode = false;

  employeeForm!: FormGroup;
  empId: number | null = null;
  loading = false;

  constructor(
    private fb: FormBuilder,
    private employeeService: EmployeeService,
    private router: Router,
    private route: ActivatedRoute,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.employeeForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', Validators.required],
      gender: ['', Validators.required],
      username: ['', Validators.required],
      password: ['', Validators.required],
      role: ['', Validators.required],
      dateOfBirth: ['', Validators.required],
      dateOfJoin: ['', Validators.required],
      departmentName: ['', Validators.required],
      designationName: ['', Validators.required],
      salary: ['', [Validators.required, Validators.min(0)]]
    });

    this.route.paramMap.subscribe(params => {
      this.empId = Number(params.get('id'));
      if (this.empId) this.loadEmployee(this.empId);
    });
  }

  toggleDarkMode() {
    this.darkMode = !this.darkMode;
  }

  loadEmployee(id: number) {
    this.loading = true;
    this.employeeService.getEmployeeById(id).subscribe({
      next: (res) => {
        this.loading = false;

        if (res.dateOfBirth)
          res.dateOfBirth = new Date(res.dateOfBirth).toISOString().substring(0, 10);

        if (res.dateOfJoin)
          res.dateOfJoin = new Date(res.dateOfJoin).toISOString().substring(0, 10);

        this.employeeForm.patchValue(res);
      },
      error: () => {
        this.loading = false;
        this.snackBar.open('Failed to load employee details', 'Close', { duration: 3000 });
      }
    });
  }

  onSubmit(): void {
    if (!this.empId) return;

    if (this.employeeForm.invalid) {
      this.snackBar.open('Please fill all required fields', 'Close', { duration: 3000 });
      return;
    }

    let formData = { ...this.employeeForm.value };

    formData.gender = formData.gender.charAt(0);
    formData.salary = parseFloat(formData.salary);
    formData.dateOfBirth = new Date(formData.dateOfBirth).toISOString();
    formData.dateOfJoin = new Date(formData.dateOfJoin).toISOString();

    this.loading = true;

    this.employeeService.updateEmployee(this.empId, formData).subscribe({
      next: () => {
        this.loading = false;
        this.snackBar.open('Employee updated successfully!', 'Close', { duration: 2500 });
        setTimeout(() => this.router.navigate(['/dashboard/getall']), 1200);
      },
      error: () => {
        this.loading = false;
        this.snackBar.open('Error updating employee.', 'Close', { duration: 3000 });
      }
    });
  }
}
