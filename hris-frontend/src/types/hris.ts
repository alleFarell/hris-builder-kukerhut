// HRIS Core Type Definitions

export type EmploymentStatus = 'active' | 'probation' | 'contract' | 'terminated' | 'resigned';
export type LeaveStatus = 'pending' | 'approved' | 'rejected' | 'cancelled';
export type AttendanceStatus = 'present' | 'absent' | 'late' | 'half-day' | 'leave';
export type ApprovalStatus = 'pending' | 'approved' | 'rejected';
export type UserRole = 'admin' | 'hr' | 'manager' | 'employee';

export interface Employee {
  id: string;
  employeeId: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  avatar?: string;
  departmentId: string;
  department?: Department;
  positionId: string;
  position?: Position;
  managerId?: string;
  manager?: Employee;
  employmentStatus: EmploymentStatus;
  joinDate: string;
  endDate?: string;
  salary: number;
  createdAt: string;
  updatedAt: string;
}

export interface Department {
  id: string;
  name: string;
  code: string;
  parentId?: string;
  managerId?: string;
  manager?: Employee;
  employeeCount: number;
  createdAt: string;
}

export interface Position {
  id: string;
  title: string;
  code: string;
  departmentId: string;
  level: number;
  minSalary: number;
  maxSalary: number;
  createdAt: string;
}

export interface Attendance {
  id: string;
  employeeId: string;
  employee?: Employee;
  date: string;
  clockIn?: string;
  clockOut?: string;
  status: AttendanceStatus;
  workHours?: number;
  overtimeHours?: number;
  notes?: string;
  createdAt: string;
}

export interface LeaveType {
  id: string;
  name: string;
  code: string;
  defaultDays: number;
  carryForward: boolean;
  maxCarryForward: number;
  color: string;
}

export interface LeaveRequest {
  id: string;
  employeeId: string;
  employee?: Employee;
  leaveTypeId: string;
  leaveType?: LeaveType;
  startDate: string;
  endDate: string;
  totalDays: number;
  reason: string;
  status: LeaveStatus;
  approverId?: string;
  approver?: Employee;
  approvedAt?: string;
  rejectionReason?: string;
  createdAt: string;
}

export interface LeaveBalance {
  id: string;
  employeeId: string;
  leaveTypeId: string;
  leaveType?: LeaveType;
  year: number;
  entitled: number;
  used: number;
  pending: number;
  balance: number;
}

export interface ApprovalRequest {
  id: string;
  type: 'leave' | 'attendance' | 'overtime' | 'expense';
  referenceId: string;
  requesterId: string;
  requester?: Employee;
  approverId: string;
  approver?: Employee;
  status: ApprovalStatus;
  level: number;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface AuditLog {
  id: string;
  userId: string;
  user?: Employee;
  action: string;
  entityType: string;
  entityId: string;
  oldValue?: Record<string, unknown>;
  newValue?: Record<string, unknown>;
  ipAddress?: string;
  createdAt: string;
}

// Dashboard Stats
export interface DashboardStats {
  totalEmployees: number;
  activeEmployees: number;
  onLeaveToday: number;
  pendingApprovals: number;
  newHiresThisMonth: number;
  attendanceRate: number;
}

export interface AttendanceSummary {
  present: number;
  absent: number;
  late: number;
  onLeave: number;
}
