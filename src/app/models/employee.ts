export interface EmployeeDto {
  empId: number;
  name: string;
  email: string;
  phone: string;
  gender: string;
  username: string;
  password: string;
  role: string;
  dateOfBirth: string;
  dateOfJoin: string;
  departmentName: string;
  designationName: string;
  salary: number;
  age?: number;
  experience?: number;
}
