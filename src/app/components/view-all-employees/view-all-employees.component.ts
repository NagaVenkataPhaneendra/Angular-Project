import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { EmployeeService } from '../../services/employee.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-view-all-employees',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './view-all-employees.component.html',
  styleUrls: ['./view-all-employees.component.css']
})
export class ViewAllEmployeesComponent implements OnInit {
  employees: any[] = [];
  pagedEmployees: any[] = [];
  columns: string[] = ['empId','name','email','phone','gender','role','departmentName','designationName','salary','age','experience'];
  
  loading = false;
  errorMessage = '';

  // Search & Filter
  searchTerm: string = '';
  filterColumn: string = 'role'; // default filter column
  selectedFilterValues: string[] = []; // selected values from dropdown

  sortColumn: string = '';
  sortDirection: 'asc' | 'desc' = 'asc';

  // Pagination
  page: number = 1;
  pageSize: number = 10;
  totalPages: number = 1;

  filterOptions: string[] = []; // options for dropdown based on column

  constructor(private employeeService: EmployeeService, private router: Router) {}

  ngOnInit(): void {
    this.getAllEmployees();
  }

  getAllEmployees(): void {
    this.loading = true;
    this.errorMessage = '';

    this.employeeService.getAllEmployees().subscribe({
      next: (res) => {
        this.employees = res;
        this.setFilterOptions();
        this.applyFilters();
        this.loading = false;
      },
      error: (err) => {
        console.error(err);
        this.errorMessage = 'Failed to load employees. Please try again.';
        this.loading = false;
      }
    });
  }

  setFilterOptions(): void {
    // populate unique values of selected column for filter dropdown
    this.filterOptions = Array.from(new Set(this.employees.map(emp => emp[this.filterColumn]))).filter(v => v != null);
    this.selectedFilterValues = [];
  }

  applyFilters(): void {
    let filtered = this.employees;

    // Global search
    if (this.searchTerm) {
      const term = this.searchTerm.toLowerCase();
      filtered = filtered.filter(emp =>
        this.columns.some(col => String(emp[col]).toLowerCase().includes(term))
      );
    }

    // Dropdown filter (multiple selection)
    if (this.selectedFilterValues.length > 0) {
      filtered = filtered.filter(emp => this.selectedFilterValues.includes(emp[this.filterColumn]));
    }

    // Sorting
    if (this.sortColumn) {
      filtered = filtered.sort((a, b) => {
        const valA = a[this.sortColumn];
        const valB = b[this.sortColumn];
        if (valA == null) return 1;
        if (valB == null) return -1;
        if (valA < valB) return this.sortDirection === 'asc' ? -1 : 1;
        if (valA > valB) return this.sortDirection === 'asc' ? 1 : -1;
        return 0;
      });
    }

    // Pagination
    this.totalPages = Math.ceil(filtered.length / this.pageSize);
    if (this.page > this.totalPages) this.page = this.totalPages || 1;
    const start = (this.page - 1) * this.pageSize;
    const end = start + this.pageSize;
    this.pagedEmployees = filtered.slice(start, end);
  }

  changeFilterColumn(col: string): void {
    this.filterColumn = col;
    this.setFilterOptions();
    this.applyFilters();
  }

  sort(col: string): void {
    if (this.sortColumn === col) {
      this.sortDirection = this.sortDirection === 'asc' ? 'desc' : 'asc';
    } else {
      this.sortColumn = col;
      this.sortDirection = 'asc';
    }
    this.applyFilters();
  }

  changePage(direction: number): void {
    this.page += direction;
    if (this.page < 1) this.page = 1;
    if (this.page > this.totalPages) this.page = this.totalPages;
    this.applyFilters();
  }

  deleteEmployee(id: number): void {
    if (!confirm(`Are you sure you want to delete employee ID ${id}?`)) return;

    this.employeeService.deleteEmployee(id).subscribe({
      next: () => {
        this.employees = this.employees.filter(e => e.empId !== id);
        this.applyFilters();
      },
      error: (err) => {
        console.error(err);
        alert('Error deleting employee.');
      }
    });
  }

  updateEmployee(id: number): void {
    if (!id) {
      alert('Invalid Employee ID');
      return;
    }
    this.router.navigate([`/dashboard/update/${id}`]);
  }
}
