import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { EmployeeDto } from '../models/employee';

@Injectable({
  providedIn: 'root'
})
export class EmployeeService {
  private apiUrl = 'https://localhost:7203/api/employee'; // update with your backend URL

  constructor(private http: HttpClient) {}

  // Helper method to calculate age
  private calculateAge(dateOfBirth: string): number {
    const dob = new Date(dateOfBirth);
    const today = new Date();
    let age = today.getFullYear() - dob.getFullYear();
    const m = today.getMonth() - dob.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < dob.getDate())) {
      age--;
    }
    return age;
  }

  // Helper method to calculate experience
  private calculateExperience(dateOfJoin: string): number {
    const doj = new Date(dateOfJoin);
    const today = new Date();
    let exp = today.getFullYear() - doj.getFullYear();
    const m = today.getMonth() - doj.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < doj.getDate())) {
      exp--;
    }
    return exp;
  }

  // Map employee data to include age & experience
  private mapEmployee(emp: EmployeeDto): EmployeeDto {
    return {
      ...emp,
      age: this.calculateAge(emp.dateOfBirth),
      experience: this.calculateExperience(emp.dateOfJoin)
    };
  }

  // Get all employees
  getAllEmployees(): Observable<EmployeeDto[]> {
    return this.http.get<EmployeeDto[]>(`${this.apiUrl}`)
      .pipe(
        map(employees => employees.map(emp => this.mapEmployee(emp)))
      );
  }

  // Get employee by ID
  getEmployeeById(id: number): Observable<EmployeeDto> {
    return this.http.get<EmployeeDto>(`${this.apiUrl}/${id}`)
      .pipe(map(emp => this.mapEmployee(emp)));
  }

  // Add new employee
  addEmployee(emp: EmployeeDto): Observable<any> {
    return this.http.post(`${this.apiUrl}`, emp);
  }

  // Update employee
  updateEmployee(id: number, emp: EmployeeDto): Observable<any> {
    return this.http.put(`${this.apiUrl}/${id}`, emp);
  }

  // Delete employee
  deleteEmployee(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }

  // Get my details
  getMyDetails(): Observable<EmployeeDto> {
    return this.http.get<EmployeeDto>(`${this.apiUrl}/mydetails`)
      .pipe(map(emp => this.mapEmployee(emp)));
  }
}
