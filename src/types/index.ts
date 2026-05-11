export type UserRole = 'Super Admin' | 'HR Manager' | 'Recruiter' | 'Payroll Officer' | 'Team Leader' | 'Employee';

export interface User {
  uid: string;
  fullName: string;
  email: string;
  role: UserRole;
  departmentId?: string;
  avatar?: string;
}

export interface Employee {
  id: string;
  userId: string;
  employeeId: string;
  jobTitle: string;
  department: string;
  hireDate: string;
  salary: number;
  status: 'Active' | 'On Leave' | 'Terminated';
  phoneNumber: string;
  email: string;
}

export interface AttendanceRecord {
  id: string;
  userId: string;
  date: string;
  checkIn?: string;
  checkOut?: string;
  status: 'Present' | 'Late' | 'Absent' | 'Early Departure';
}

export interface LeaveRequest {
  id: string;
  userId: string;
  userName: string;
  type: 'Annual' | 'Sick' | 'Unpaid' | 'Maternity' | 'Paternity';
  startDate: string;
  endDate: string;
  reason: string;
  status: 'Pending' | 'Approved' | 'Rejected';
}

export interface PayrollRecord {
  id: string;
  userId: string;
  userName: string;
  month: string;
  baseSalary: number;
  bonuses: number;
  deductions: number;
  tax: number;
  netSalary: number;
  status: 'Draft' | 'Paid';
}

export interface JobPosting {
  id: string;
  title: string;
  description: string;
  department: string;
  status: 'Open' | 'Closed';
  createdAt: string;
  applicantsCount: number;
}
