import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { EmployeeService } from '../../services/employee.service'; // ✅ Import service

@Component({
  selector: 'app-add-employee',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './add-employee.component.html',
  styleUrls: ['./add-employee.component.css']
})
export class AddEmployeeComponent {
  employeeForm: FormGroup;
  errorMessage: string = '';
  successMessage: string = '';
  loading: boolean = false;

  constructor(
    private fb: FormBuilder,
    private employeeService: EmployeeService, // ✅ Inject service
    private router: Router
  ) {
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
  }

  get f() {
    return this.employeeForm.controls;
  }

  onSubmit(): void {
    if (this.employeeForm.invalid) {
      this.errorMessage = 'Please fill in all required fields correctly.';
      return;
    }

    this.loading = true;
    this.errorMessage = '';
    this.successMessage = '';

    // ✅ Use service method instead of direct HttpClient
    this.employeeService.addEmployee(this.employeeForm.value).subscribe({
      next: (res) => {
        this.successMessage = res.message || 'Employee added successfully!';
        this.employeeForm.reset();
        this.loading = false;
      },
      error: (err) => {
        console.error(err);
        this.errorMessage = 'Error adding employee. Please try again.';
        this.loading = false;
      }
    });
  }
}
