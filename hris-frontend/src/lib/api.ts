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

const API_BASE_URL = 'http://localhost:8000/api';

export const api = {
  getDepartments: async (): Promise<Department[]> => {
    const res = await fetch(`${API_BASE_URL}/departments`);
    if (!res.ok) throw new Error('Failed to fetch departments');
    return res.json();
  },
  
  getPositions: async (): Promise<Position[]> => {
    const res = await fetch(`${API_BASE_URL}/positions`);
    if (!res.ok) throw new Error('Failed to fetch positions');
    return res.json();
  },
  
  getEmployees: async (): Promise<Employee[]> => {
    const res = await fetch(`${API_BASE_URL}/employees`);
    if (!res.ok) throw new Error('Failed to fetch employees');
    return res.json();
  },
  
  getAttendance: async (): Promise<Attendance[]> => {
    const res = await fetch(`${API_BASE_URL}/attendance`);
    if (!res.ok) throw new Error('Failed to fetch attendance');
    return res.json();
  },
  
  getLeaveRequests: async (): Promise<LeaveRequest[]> => {
    const res = await fetch(`${API_BASE_URL}/leave`);
    if (!res.ok) throw new Error('Failed to fetch leave requests');
    return res.json();
  },
  
  getApprovals: async (): Promise<ApprovalRequest[]> => {
    const res = await fetch(`${API_BASE_URL}/approvals`);
    if (!res.ok) throw new Error('Failed to fetch approvals');
    return res.json();
  },
  
  getDashboardStats: async (): Promise<DashboardStats> => {
    const res = await fetch(`${API_BASE_URL}/dashboard/stats`);
    if (!res.ok) throw new Error('Failed to fetch dashboard stats');
    return res.json();
  }
};
