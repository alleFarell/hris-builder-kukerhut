from pydantic import BaseModel, EmailStr, ConfigDict
from typing import List, Optional, Any
from datetime import date, datetime

class ORMBase(BaseModel):
    model_config = ConfigDict(from_attributes=True)

class DepartmentBase(BaseModel):
    name: str
    code: str
    parentId: Optional[str] = None
    managerId: Optional[str] = None

class DepartmentCreate(DepartmentBase):
    pass

class DepartmentResponse(DepartmentBase, ORMBase):
    id: str
    employeeCount: int
    createdAt: datetime

class PositionBase(BaseModel):
    title: str
    code: str
    departmentId: str
    level: int
    minSalary: float
    maxSalary: float

class PositionCreate(PositionBase):
    pass

class PositionResponse(PositionBase, ORMBase):
    id: str
    createdAt: datetime
    department: Optional[DepartmentResponse] = None

class EmployeeBase(BaseModel):
    employeeId: str
    firstName: str
    lastName: str
    email: EmailStr
    phone: str
    avatar: Optional[str] = None
    departmentId: str
    positionId: str
    managerId: Optional[str] = None
    employmentStatus: str
    joinDate: date
    endDate: Optional[date] = None
    salary: float

class EmployeeCreate(EmployeeBase):
    pass

class EmployeeResponse(EmployeeBase, ORMBase):
    id: str
    createdAt: datetime
    updatedAt: datetime
    department: Optional[DepartmentResponse] = None
    position: Optional[PositionResponse] = None

class AttendanceBase(BaseModel):
    employeeId: str
    date: date
    clockIn: Optional[str] = None
    clockOut: Optional[str] = None
    status: str
    workHours: Optional[float] = None
    overtimeHours: Optional[float] = None
    notes: Optional[str] = None

class AttendanceCreate(AttendanceBase):
    pass

class AttendanceResponse(AttendanceBase, ORMBase):
    id: str
    createdAt: datetime
    employee: Optional[EmployeeResponse] = None

class LeaveTypeResponse(ORMBase):
    id: str
    name: str
    code: str
    defaultDays: int
    carryForward: bool
    maxCarryForward: int
    color: str

class LeaveRequestBase(BaseModel):
    employeeId: str
    leaveTypeId: str
    startDate: date
    endDate: date
    totalDays: int
    reason: str
    status: str

class LeaveRequestCreate(LeaveRequestBase):
    pass

class LeaveRequestResponse(LeaveRequestBase, ORMBase):
    id: str
    approverId: Optional[str] = None
    approvedAt: Optional[datetime] = None
    rejectionReason: Optional[str] = None
    createdAt: datetime
    employee: Optional[EmployeeResponse] = None
    leave_type: Optional[LeaveTypeResponse] = None

class ApprovalRequestResponse(ORMBase):
    id: str
    type: str
    referenceId: str
    requesterId: str
    approverId: str
    status: str
    level: int
    notes: Optional[str] = None
    createdAt: datetime
    updatedAt: datetime
    requester: Optional[EmployeeResponse] = None
    approver: Optional[EmployeeResponse] = None

class DashboardStats(BaseModel):
    totalEmployees: int
    activeEmployees: int
    onLeaveToday: int
    pendingApprovals: int
    newHiresThisMonth: int
    attendanceRate: float
