import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { RouterModule, Router, ActivatedRoute } from '@angular/router';
import { EmployeeService } from '../../services/employee.service';

@Component({
  selector: 'app-update-employee',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './update-employee.component.html',
  styleUrls: ['./update-employee.component.css']
})
export class UpdateEmployeeComponent implements OnInit {
  employeeForm: FormGroup;
  empId: number | null = null;
  loading = false;
  successMessage = '';
  errorMessage = '';

  constructor(
    private fb: FormBuilder,
    private employeeService: EmployeeService,
    private router: Router,
    private route: ActivatedRoute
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

  ngOnInit(): void {
    // ✅ Watch for changes in route parameter (auto refresh)
    this.route.paramMap.subscribe(params => {
      const idParam = params.get('id');
      this.empId = idParam ? +idParam : null;

      if (!this.empId) {
        this.errorMessage = 'No employee ID provided.';
        return;
      }

      this.successMessage = '';
      this.errorMessage = '';
      this.loadEmployee(this.empId);
    });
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
      error: (err) => {
        this.loading = false;
        console.error(err);
        this.errorMessage = 'Failed to load employee details.';
      }
    });
  }

  get f() {
    return this.employeeForm.controls;
  }

  onSubmit(): void {
    if (!this.empId) return;

    if (this.employeeForm.invalid) {
      this.errorMessage = 'Please fill all required fields.';
      return;
    }

    const formData = { ...this.employeeForm.value };
    formData.gender = formData.gender.charAt(0);
    formData.salary = parseFloat(formData.salary);
    formData.dateOfBirth = new Date(formData.dateOfBirth).toISOString();
    formData.dateOfJoin = new Date(formData.dateOfJoin).toISOString();

    this.loading = true;
    this.errorMessage = '';
    this.successMessage = '';

    this.employeeService.updateEmployee(this.empId, formData).subscribe({
      next: () => {
        this.successMessage = '✅ Employee updated successfully!';
        this.loading = false;
        setTimeout(() => this.router.navigate(['/dashboard/getall']), 1500);
      },
      error: (err) => {
        console.error(err);
        this.errorMessage = '❌ Error updating employee. Please try again.';
        this.loading = false;
      }
    });
  }
}
