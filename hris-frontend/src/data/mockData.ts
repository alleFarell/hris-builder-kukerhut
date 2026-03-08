import { 
  Employee, 
  Department, 
  Position, 
  Attendance, 
  LeaveRequest, 
  LeaveType,
  LeaveBalance,
  ApprovalRequest,
  DashboardStats,
  AttendanceSummary 
} from '@/types/hris';

// Departments
export const departments: Department[] = [
  { id: '1', name: 'Engineering', code: 'ENG', employeeCount: 45, createdAt: '2024-01-01' },
  { id: '2', name: 'Human Resources', code: 'HR', employeeCount: 8, createdAt: '2024-01-01' },
  { id: '3', name: 'Finance', code: 'FIN', employeeCount: 12, createdAt: '2024-01-01' },
  { id: '4', name: 'Marketing', code: 'MKT', employeeCount: 15, createdAt: '2024-01-01' },
  { id: '5', name: 'Operations', code: 'OPS', employeeCount: 20, createdAt: '2024-01-01' },
  { id: '6', name: 'Sales', code: 'SLS', employeeCount: 25, createdAt: '2024-01-01' },
];

// Positions
export const positions: Position[] = [
  { id: '1', title: 'Software Engineer', code: 'SE', departmentId: '1', level: 3, minSalary: 60000, maxSalary: 90000, createdAt: '2024-01-01' },
  { id: '2', title: 'Senior Software Engineer', code: 'SSE', departmentId: '1', level: 4, minSalary: 90000, maxSalary: 130000, createdAt: '2024-01-01' },
  { id: '3', title: 'Engineering Manager', code: 'EM', departmentId: '1', level: 5, minSalary: 120000, maxSalary: 160000, createdAt: '2024-01-01' },
  { id: '4', title: 'HR Specialist', code: 'HRS', departmentId: '2', level: 3, minSalary: 50000, maxSalary: 70000, createdAt: '2024-01-01' },
  { id: '5', title: 'HR Manager', code: 'HRM', departmentId: '2', level: 5, minSalary: 80000, maxSalary: 110000, createdAt: '2024-01-01' },
  { id: '6', title: 'Financial Analyst', code: 'FA', departmentId: '3', level: 3, minSalary: 55000, maxSalary: 80000, createdAt: '2024-01-01' },
];

// Employees
export const employees: Employee[] = [
  {
    id: '1',
    employeeId: 'EMP001',
    firstName: 'Sarah',
    lastName: 'Johnson',
    email: 'sarah.johnson@company.com',
    phone: '+1 555-0101',
    departmentId: '1',
    department: departments[0],
    positionId: '3',
    position: positions[2],
    employmentStatus: 'active',
    joinDate: '2021-03-15',
    salary: 145000,
    createdAt: '2021-03-15',
    updatedAt: '2024-01-10',
  },
  {
    id: '2',
    employeeId: 'EMP002',
    firstName: 'Michael',
    lastName: 'Chen',
    email: 'michael.chen@company.com',
    phone: '+1 555-0102',
    departmentId: '1',
    department: departments[0],
    positionId: '2',
    position: positions[1],
    managerId: '1',
    employmentStatus: 'active',
    joinDate: '2022-06-01',
    salary: 115000,
    createdAt: '2022-06-01',
    updatedAt: '2024-01-10',
  },
  {
    id: '3',
    employeeId: 'EMP003',
    firstName: 'Emily',
    lastName: 'Davis',
    email: 'emily.davis@company.com',
    phone: '+1 555-0103',
    departmentId: '2',
    department: departments[1],
    positionId: '5',
    position: positions[4],
    employmentStatus: 'active',
    joinDate: '2020-08-20',
    salary: 95000,
    createdAt: '2020-08-20',
    updatedAt: '2024-01-10',
  },
  {
    id: '4',
    employeeId: 'EMP004',
    firstName: 'James',
    lastName: 'Wilson',
    email: 'james.wilson@company.com',
    phone: '+1 555-0104',
    departmentId: '1',
    department: departments[0],
    positionId: '1',
    position: positions[0],
    managerId: '2',
    employmentStatus: 'probation',
    joinDate: '2024-01-02',
    salary: 75000,
    createdAt: '2024-01-02',
    updatedAt: '2024-01-10',
  },
  {
    id: '5',
    employeeId: 'EMP005',
    firstName: 'Amanda',
    lastName: 'Martinez',
    email: 'amanda.martinez@company.com',
    phone: '+1 555-0105',
    departmentId: '4',
    department: departments[3],
    positionId: '1',
    employmentStatus: 'active',
    joinDate: '2023-02-14',
    salary: 68000,
    createdAt: '2023-02-14',
    updatedAt: '2024-01-10',
  },
  {
    id: '6',
    employeeId: 'EMP006',
    firstName: 'David',
    lastName: 'Thompson',
    email: 'david.thompson@company.com',
    phone: '+1 555-0106',
    departmentId: '3',
    department: departments[2],
    positionId: '6',
    position: positions[5],
    employmentStatus: 'active',
    joinDate: '2022-11-08',
    salary: 72000,
    createdAt: '2022-11-08',
    updatedAt: '2024-01-10',
  },
  {
    id: '7',
    employeeId: 'EMP007',
    firstName: 'Jessica',
    lastName: 'Brown',
    email: 'jessica.brown@company.com',
    phone: '+1 555-0107',
    departmentId: '5',
    department: departments[4],
    positionId: '1',
    employmentStatus: 'contract',
    joinDate: '2023-09-01',
    endDate: '2024-08-31',
    salary: 65000,
    createdAt: '2023-09-01',
    updatedAt: '2024-01-10',
  },
  {
    id: '8',
    employeeId: 'EMP008',
    firstName: 'Robert',
    lastName: 'Garcia',
    email: 'robert.garcia@company.com',
    phone: '+1 555-0108',
    departmentId: '6',
    department: departments[5],
    positionId: '1',
    employmentStatus: 'active',
    joinDate: '2021-07-22',
    salary: 82000,
    createdAt: '2021-07-22',
    updatedAt: '2024-01-10',
  },
];

// Leave Types
export const leaveTypes: LeaveType[] = [
  { id: '1', name: 'Annual Leave', code: 'AL', defaultDays: 20, carryForward: true, maxCarryForward: 5, color: '#2563eb' },
  { id: '2', name: 'Sick Leave', code: 'SL', defaultDays: 10, carryForward: false, maxCarryForward: 0, color: '#dc2626' },
  { id: '3', name: 'Personal Leave', code: 'PL', defaultDays: 3, carryForward: false, maxCarryForward: 0, color: '#7c3aed' },
  { id: '4', name: 'Maternity Leave', code: 'ML', defaultDays: 90, carryForward: false, maxCarryForward: 0, color: '#ec4899' },
  { id: '5', name: 'Paternity Leave', code: 'PTL', defaultDays: 10, carryForward: false, maxCarryForward: 0, color: '#0891b2' },
];

// Leave Requests
export const leaveRequests: LeaveRequest[] = [
  {
    id: '1',
    employeeId: '2',
    employee: employees[1],
    leaveTypeId: '1',
    leaveType: leaveTypes[0],
    startDate: '2024-01-22',
    endDate: '2024-01-26',
    totalDays: 5,
    reason: 'Family vacation',
    status: 'pending',
    createdAt: '2024-01-15',
  },
  {
    id: '2',
    employeeId: '5',
    employee: employees[4],
    leaveTypeId: '2',
    leaveType: leaveTypes[1],
    startDate: '2024-01-18',
    endDate: '2024-01-19',
    totalDays: 2,
    reason: 'Not feeling well',
    status: 'approved',
    approverId: '3',
    approver: employees[2],
    approvedAt: '2024-01-17',
    createdAt: '2024-01-17',
  },
  {
    id: '3',
    employeeId: '6',
    employee: employees[5],
    leaveTypeId: '1',
    leaveType: leaveTypes[0],
    startDate: '2024-02-05',
    endDate: '2024-02-09',
    totalDays: 5,
    reason: 'Personal travel',
    status: 'pending',
    createdAt: '2024-01-20',
  },
];

// Leave Balances
export const leaveBalances: LeaveBalance[] = [
  { id: '1', employeeId: '2', leaveTypeId: '1', year: 2024, entitled: 20, used: 3, pending: 5, balance: 12 },
  { id: '2', employeeId: '2', leaveTypeId: '2', year: 2024, entitled: 10, used: 1, pending: 0, balance: 9 },
  { id: '3', employeeId: '5', leaveTypeId: '1', year: 2024, entitled: 20, used: 8, pending: 0, balance: 12 },
  { id: '4', employeeId: '5', leaveTypeId: '2', year: 2024, entitled: 10, used: 2, pending: 0, balance: 8 },
];

// Today's Attendance
const today = new Date().toISOString().split('T')[0];
export const todayAttendance: Attendance[] = [
  { id: '1', employeeId: '1', employee: employees[0], date: today, clockIn: '08:45', clockOut: '17:30', status: 'present', workHours: 8.75, createdAt: today },
  { id: '2', employeeId: '2', employee: employees[1], date: today, clockIn: '09:15', status: 'late', workHours: 0, createdAt: today },
  { id: '3', employeeId: '3', employee: employees[2], date: today, clockIn: '08:30', clockOut: '17:00', status: 'present', workHours: 8.5, createdAt: today },
  { id: '4', employeeId: '4', employee: employees[3], date: today, clockIn: '08:55', status: 'present', workHours: 0, createdAt: today },
  { id: '5', employeeId: '5', employee: employees[4], date: today, status: 'leave', createdAt: today },
  { id: '6', employeeId: '6', employee: employees[5], date: today, clockIn: '08:40', status: 'present', workHours: 0, createdAt: today },
  { id: '7', employeeId: '7', employee: employees[6], date: today, status: 'absent', createdAt: today },
  { id: '8', employeeId: '8', employee: employees[7], date: today, clockIn: '09:00', clockOut: '18:00', status: 'present', workHours: 9, overtimeHours: 1, createdAt: today },
];

// Pending Approvals
export const pendingApprovals: ApprovalRequest[] = [
  {
    id: '1',
    type: 'leave',
    referenceId: '1',
    requesterId: '2',
    requester: employees[1],
    approverId: '1',
    approver: employees[0],
    status: 'pending',
    level: 1,
    createdAt: '2024-01-15',
    updatedAt: '2024-01-15',
  },
  {
    id: '2',
    type: 'leave',
    referenceId: '3',
    requesterId: '6',
    requester: employees[5],
    approverId: '3',
    approver: employees[2],
    status: 'pending',
    level: 1,
    createdAt: '2024-01-20',
    updatedAt: '2024-01-20',
  },
  {
    id: '3',
    type: 'overtime',
    referenceId: 'OT001',
    requesterId: '8',
    requester: employees[7],
    approverId: '1',
    approver: employees[0],
    status: 'pending',
    level: 1,
    notes: '2 hours overtime for project deadline',
    createdAt: '2024-01-21',
    updatedAt: '2024-01-21',
  },
];

// Dashboard Stats
export const dashboardStats: DashboardStats = {
  totalEmployees: 125,
  activeEmployees: 118,
  onLeaveToday: 3,
  pendingApprovals: 5,
  newHiresThisMonth: 4,
  attendanceRate: 94.5,
};

export const attendanceSummary: AttendanceSummary = {
  present: 105,
  absent: 8,
  late: 7,
  onLeave: 5,
};

// Monthly attendance data for charts
export const monthlyAttendanceData = [
  { month: 'Jan', present: 95, absent: 3, late: 2 },
  { month: 'Feb', present: 92, absent: 5, late: 3 },
  { month: 'Mar', present: 97, absent: 2, late: 1 },
  { month: 'Apr', present: 94, absent: 4, late: 2 },
  { month: 'May', present: 96, absent: 2, late: 2 },
  { month: 'Jun', present: 93, absent: 4, late: 3 },
];

// Department headcount
export const departmentHeadcount = [
  { name: 'Engineering', value: 45, color: 'hsl(173, 58%, 39%)' },
  { name: 'Sales', value: 25, color: 'hsl(222, 47%, 35%)' },
  { name: 'Operations', value: 20, color: 'hsl(38, 92%, 50%)' },
  { name: 'Marketing', value: 15, color: 'hsl(142, 71%, 45%)' },
  { name: 'Finance', value: 12, color: 'hsl(217, 91%, 60%)' },
  { name: 'HR', value: 8, color: 'hsl(0, 72%, 51%)' },
];
