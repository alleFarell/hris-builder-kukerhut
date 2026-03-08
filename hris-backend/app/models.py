import uuid
from datetime import datetime, date
from typing import List, Optional
from sqlalchemy import Column, String, Integer, Float, Boolean, Date, DateTime, ForeignKey, Text
from sqlalchemy.orm import relationship, Mapped, mapped_column
from sqlalchemy.dialects.postgresql import UUID, JSONB
from .database import Base

def generate_uuid():
    return str(uuid.uuid4())

class Department(Base):
    __tablename__ = "departments"

    id: Mapped[str] = mapped_column(String, primary_key=True, default=generate_uuid)
    name: Mapped[str] = mapped_column(String, index=True)
    code: Mapped[str] = mapped_column(String, unique=True, index=True)
    parentId: Mapped[Optional[str]] = mapped_column(String, ForeignKey("departments.id", ondelete="RESTRICT"), nullable=True)
    managerId: Mapped[Optional[str]] = mapped_column(String, ForeignKey("employees.id", ondelete="RESTRICT"), nullable=True)
    employeeCount: Mapped[int] = mapped_column(Integer, default=0)
    createdAt: Mapped[datetime] = mapped_column(DateTime, default=datetime.utcnow)

    # Relationships
    employees: Mapped[List["Employee"]] = relationship("Employee", foreign_keys="Employee.departmentId", back_populates="department")
    positions: Mapped[List["Position"]] = relationship("Position", back_populates="department")


class Position(Base):
    __tablename__ = "positions"

    id: Mapped[str] = mapped_column(String, primary_key=True, default=generate_uuid)
    title: Mapped[str] = mapped_column(String)
    code: Mapped[str] = mapped_column(String, unique=True)
    departmentId: Mapped[str] = mapped_column(String, ForeignKey("departments.id", ondelete="RESTRICT"))
    level: Mapped[int] = mapped_column(Integer)
    minSalary: Mapped[float] = mapped_column(Float)
    maxSalary: Mapped[float] = mapped_column(Float)
    createdAt: Mapped[datetime] = mapped_column(DateTime, default=datetime.utcnow)

    department: Mapped["Department"] = relationship("Department", back_populates="positions")
    employees: Mapped[List["Employee"]] = relationship("Employee", back_populates="position")


class Employee(Base):
    __tablename__ = "employees"

    id: Mapped[str] = mapped_column(String, primary_key=True, default=generate_uuid)
    employeeId: Mapped[str] = mapped_column(String, unique=True, index=True)
    firstName: Mapped[str] = mapped_column(String)
    lastName: Mapped[str] = mapped_column(String)
    email: Mapped[str] = mapped_column(String, unique=True)
    phone: Mapped[str] = mapped_column(String)
    avatar: Mapped[Optional[str]] = mapped_column(String, nullable=True)
    
    departmentId: Mapped[str] = mapped_column(String, ForeignKey("departments.id", ondelete="RESTRICT"))
    positionId: Mapped[str] = mapped_column(String, ForeignKey("positions.id", ondelete="RESTRICT"))
    managerId: Mapped[Optional[str]] = mapped_column(String, ForeignKey("employees.id", ondelete="RESTRICT"), nullable=True)
    
    # enum: active, probation, contract, terminated, resigned
    employmentStatus: Mapped[str] = mapped_column(String)
    joinDate: Mapped[date] = mapped_column(Date)
    endDate: Mapped[Optional[date]] = mapped_column(Date, nullable=True)
    salary: Mapped[float] = mapped_column(Float)
    
    createdAt: Mapped[datetime] = mapped_column(DateTime, default=datetime.utcnow)
    updatedAt: Mapped[datetime] = mapped_column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    # Relationships
    department: Mapped["Department"] = relationship("Department", foreign_keys=[departmentId], back_populates="employees")
    position: Mapped["Position"] = relationship("Position", back_populates="employees")
    manager: Mapped[Optional["Employee"]] = relationship("Employee", remote_side=[id])

    attendances: Mapped[List["Attendance"]] = relationship("Attendance", back_populates="employee")
    leave_requests: Mapped[List["LeaveRequest"]] = relationship("LeaveRequest", foreign_keys="LeaveRequest.employeeId", back_populates="employee")
    leave_balances: Mapped[List["LeaveBalance"]] = relationship("LeaveBalance", back_populates="employee")


class Attendance(Base):
    __tablename__ = "attendances"

    id: Mapped[str] = mapped_column(String, primary_key=True, default=generate_uuid)
    employeeId: Mapped[str] = mapped_column(String, ForeignKey("employees.id", ondelete="RESTRICT"))
    date: Mapped[date] = mapped_column(Date)
    clockIn: Mapped[Optional[str]] = mapped_column(String, nullable=True) # Storing time as string for simplicity like JS
    clockOut: Mapped[Optional[str]] = mapped_column(String, nullable=True)
    status: Mapped[str] = mapped_column(String) # present, absent, late, half-day, leave
    workHours: Mapped[Optional[float]] = mapped_column(Float, nullable=True)
    overtimeHours: Mapped[Optional[float]] = mapped_column(Float, nullable=True)
    notes: Mapped[Optional[str]] = mapped_column(Text, nullable=True)
    createdAt: Mapped[datetime] = mapped_column(DateTime, default=datetime.utcnow)

    employee: Mapped["Employee"] = relationship("Employee", back_populates="attendances")


class LeaveType(Base):
    __tablename__ = "leave_types"

    id: Mapped[str] = mapped_column(String, primary_key=True, default=generate_uuid)
    name: Mapped[str] = mapped_column(String)
    code: Mapped[str] = mapped_column(String, unique=True)
    defaultDays: Mapped[int] = mapped_column(Integer)
    carryForward: Mapped[bool] = mapped_column(Boolean)
    maxCarryForward: Mapped[int] = mapped_column(Integer)
    color: Mapped[str] = mapped_column(String)


class LeaveRequest(Base):
    __tablename__ = "leave_requests"

    id: Mapped[str] = mapped_column(String, primary_key=True, default=generate_uuid)
    employeeId: Mapped[str] = mapped_column(String, ForeignKey("employees.id", ondelete="RESTRICT"))
    leaveTypeId: Mapped[str] = mapped_column(String, ForeignKey("leave_types.id", ondelete="RESTRICT"))
    startDate: Mapped[date] = mapped_column(Date)
    endDate: Mapped[date] = mapped_column(Date)
    totalDays: Mapped[int] = mapped_column(Integer)
    reason: Mapped[str] = mapped_column(Text)
    status: Mapped[str] = mapped_column(String) # pending, approved, rejected, cancelled
    
    approverId: Mapped[Optional[str]] = mapped_column(String, ForeignKey("employees.id", ondelete="RESTRICT"), nullable=True)
    approvedAt: Mapped[Optional[datetime]] = mapped_column(DateTime, nullable=True)
    rejectionReason: Mapped[Optional[str]] = mapped_column(Text, nullable=True)
    createdAt: Mapped[datetime] = mapped_column(DateTime, default=datetime.utcnow)

    employee: Mapped["Employee"] = relationship("Employee", foreign_keys=[employeeId], back_populates="leave_requests")
    leave_type: Mapped["LeaveType"] = relationship("LeaveType")
    approver: Mapped[Optional["Employee"]] = relationship("Employee", foreign_keys=[approverId])


class LeaveBalance(Base):
    __tablename__ = "leave_balances"

    id: Mapped[str] = mapped_column(String, primary_key=True, default=generate_uuid)
    employeeId: Mapped[str] = mapped_column(String, ForeignKey("employees.id", ondelete="RESTRICT"))
    leaveTypeId: Mapped[str] = mapped_column(String, ForeignKey("leave_types.id", ondelete="RESTRICT"))
    year: Mapped[int] = mapped_column(Integer)
    entitled: Mapped[float] = mapped_column(Float)
    used: Mapped[float] = mapped_column(Float)
    pending: Mapped[float] = mapped_column(Float)
    balance: Mapped[float] = mapped_column(Float)

    employee: Mapped["Employee"] = relationship("Employee", back_populates="leave_balances")
    leave_type: Mapped["LeaveType"] = relationship("LeaveType")


class ApprovalRequest(Base):
    __tablename__ = "approval_requests"

    id: Mapped[str] = mapped_column(String, primary_key=True, default=generate_uuid)
    type: Mapped[str] = mapped_column(String) # leave, attendance, overtime, expense
    referenceId: Mapped[str] = mapped_column(String)
    requesterId: Mapped[str] = mapped_column(String, ForeignKey("employees.id", ondelete="RESTRICT"))
    approverId: Mapped[str] = mapped_column(String, ForeignKey("employees.id", ondelete="RESTRICT"))
    status: Mapped[str] = mapped_column(String) # pending, approved, rejected
    level: Mapped[int] = mapped_column(Integer)
    notes: Mapped[Optional[str]] = mapped_column(Text, nullable=True)
    createdAt: Mapped[datetime] = mapped_column(DateTime, default=datetime.utcnow)
    updatedAt: Mapped[datetime] = mapped_column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    requester: Mapped["Employee"] = relationship("Employee", foreign_keys=[requesterId])
    approver: Mapped["Employee"] = relationship("Employee", foreign_keys=[approverId])


class AuditLog(Base):
    __tablename__ = "audit_logs"

    id: Mapped[str] = mapped_column(String, primary_key=True, default=generate_uuid)
    userId: Mapped[str] = mapped_column(String, ForeignKey("employees.id", ondelete="RESTRICT"))
    action: Mapped[str] = mapped_column(String)
    entityType: Mapped[str] = mapped_column(String)
    entityId: Mapped[str] = mapped_column(String)
    oldValue: Mapped[Optional[dict]] = mapped_column(JSONB, nullable=True)
    newValue: Mapped[Optional[dict]] = mapped_column(JSONB, nullable=True)
    ipAddress: Mapped[Optional[str]] = mapped_column(String, nullable=True)
    createdAt: Mapped[datetime] = mapped_column(DateTime, default=datetime.utcnow)

    user: Mapped["Employee"] = relationship("Employee")
