import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { EmployeeService } from '../../services/employee.service';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { CommonModule } from '@angular/common';
import { MatTabsModule } from '@angular/material/tabs';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatIconModule } from '@angular/material/icon';
import { ReactiveFormsModule as RFModule } from '@angular/forms';

@Component({
  selector: 'app-add-employee',
  standalone: true,
  imports: [
    CommonModule,
    RFModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatSnackBarModule,
    MatTabsModule,
    MatExpansionModule,
    MatIconModule
  ],
  templateUrl: './add-employee.component.html',
  styleUrls: ['./add-employee.component.css']
})
export class AddEmployeeComponent implements OnInit {
  employeeForm!: FormGroup;

  // Accordion panel states
  personalInfoExpanded = false;
  otherInfoExpanded = false;
  jobInfoExpanded = false;

  hidePassword = true; // Password toggle

  constructor(
    private fb: FormBuilder,
    private employeeService: EmployeeService,
    private snackbar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.employeeForm = this.fb.group({
      name: ['', Validators.required],
      password: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      role: ['', Validators.required],
      phone: ['', Validators.required],
      dateOfBirth: ['', Validators.required],
      gender: ['', Validators.required],
      dateOfJoin: ['', Validators.required],
      username: ['', Validators.required],
      departmentName: ['', Validators.required],
      designationName: ['', Validators.required],
      salary: ['', Validators.required],
    });
  }

  onSubmit() {
    if (this.employeeForm.invalid) {
      this.snackbar.open('Please fill all required fields', 'Close', { duration: 3000 });
      return;
    }

    const payload = {
      ...this.employeeForm.value,
      dateOfBirth: new Date(this.employeeForm.value.dateOfBirth),
      dateOfJoin: new Date(this.employeeForm.value.dateOfJoin)
    };

    this.employeeService.addEmployee(payload).subscribe({
      next: () => {
        this.snackbar.open('Employee Added Successfully!', 'Close', { duration: 3000 });
        this.employeeForm.reset();
      },
      error: err => {
        console.error("Add Employee Error:", err);
        this.snackbar.open('Failed to add employee', 'Close', { duration: 3000 });
      }
    });
  }
}
