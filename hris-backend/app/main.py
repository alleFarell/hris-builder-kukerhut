from fastapi import FastAPI, Depends, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import joinedload, selectinload
from typing import List

from . import models, schemas
from .database import get_db, engine, Base

app = FastAPI(title="HRIS API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # In production, restrict this to frontend URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.on_event("startup")
async def startup():
    # Only for development: Create tables if they don't exist
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)

@app.get("/")
def read_root():
    return {"message": "HRIS API is running"}

# --- DEPARTMENTS ---
@app.get("/api/departments", response_model=List[schemas.DepartmentResponse])
async def read_departments(db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(models.Department))
    return result.scalars().all()

@app.delete("/api/departments/{dept_id}")
async def delete_department(dept_id: str, db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(models.Department).where(models.Department.id == dept_id))
    department = result.scalars().first()
    if not department:
        raise HTTPException(status_code=404, detail="Department not found")
    try:
        await db.delete(department)
        await db.commit()
    except IntegrityError:
        await db.rollback()
        raise HTTPException(status_code=400, detail="Cannot delete department because it still contains employees or positions.")
    return {"message": "Department deleted successfully"}

# --- EMPLOYEES ---
@app.get("/api/employees", response_model=List[schemas.EmployeeResponse])
async def read_employees(db: AsyncSession = Depends(get_db)):
    # Using selectinload for relationships to avoid lazy-loading errors in async mode
    result = await db.execute(
        select(models.Employee).options(
            selectinload(models.Employee.department),
            selectinload(models.Employee.position).selectinload(models.Position.department)
        )
    )
    employees = result.scalars().all()
    # Explicitly convert to Pydantic models while the session is still open
    return [schemas.EmployeeResponse.model_validate(e) for e in employees]

@app.get("/api/employees/{employee_id}", response_model=schemas.EmployeeResponse)
async def read_employee(employee_id: str, db: AsyncSession = Depends(get_db)):
    result = await db.execute(
        select(models.Employee)
        .where(models.Employee.id == employee_id)
        .options(
            selectinload(models.Employee.department),
            selectinload(models.Employee.position).selectinload(models.Position.department)
        )
    )
    employee = result.scalars().first()
    if not employee:
        raise HTTPException(status_code=404, detail="Employee not found")
    return employee

@app.delete("/api/employees/{employee_id}")
async def delete_employee(employee_id: str, db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(models.Employee).where(models.Employee.id == employee_id))
    employee = result.scalars().first()
    if not employee:
        raise HTTPException(status_code=404, detail="Employee not found")
    try:
        await db.delete(employee)
        await db.commit()
    except IntegrityError:
        await db.rollback()
        raise HTTPException(status_code=400, detail="Cannot delete employee due to existing related records (e.g. attendance, leave, approvals).")
    return {"message": "Employee deleted successfully"}

# --- ATTENDANCE ---
@app.get("/api/attendance", response_model=List[schemas.AttendanceResponse])
async def read_attendances(db: AsyncSession = Depends(get_db)):
    result = await db.execute(
        select(models.Attendance).options(
            joinedload(models.Attendance.employee).joinedload(models.Employee.department),
            joinedload(models.Attendance.employee).joinedload(models.Employee.position).joinedload(models.Position.department)
        )
    )
    return result.scalars().all()

# --- LEAVE REQUESTS ---
@app.get("/api/leave", response_model=List[schemas.LeaveRequestResponse])
async def read_leave_requests(db: AsyncSession = Depends(get_db)):
    result = await db.execute(
        select(models.LeaveRequest).options(
            joinedload(models.LeaveRequest.employee).joinedload(models.Employee.department),
            joinedload(models.LeaveRequest.employee).joinedload(models.Employee.position).joinedload(models.Position.department),
            joinedload(models.LeaveRequest.leave_type)
        )
    )
    return result.scalars().all()

# --- APPROVALS ---
@app.get("/api/approvals", response_model=List[schemas.ApprovalRequestResponse])
async def read_approvals(db: AsyncSession = Depends(get_db)):
    result = await db.execute(
        select(models.ApprovalRequest).options(
            joinedload(models.ApprovalRequest.requester).joinedload(models.Employee.department),
            joinedload(models.ApprovalRequest.requester).joinedload(models.Employee.position).joinedload(models.Position.department),
            joinedload(models.ApprovalRequest.approver).joinedload(models.Employee.department),
            joinedload(models.ApprovalRequest.approver).joinedload(models.Employee.position).joinedload(models.Position.department)
        )
    )
    return result.scalars().all()

# --- DASHBOARD STATS ---
@app.get("/api/dashboard/stats", response_model=schemas.DashboardStats)
async def read_dashboard_stats(db: AsyncSession = Depends(get_db)):
    # Simple count aggregations for dashboard
    emp_result = await db.execute(select(models.Employee))
    employees = emp_result.scalars().all()
    
    total_employees = len(employees)
    active_employees = sum(1 for e in employees if e.employmentStatus == 'active')
    
    # Ideally should join and group by, returning simple mock calc for un-seeded states
    return schemas.DashboardStats(
        totalEmployees=total_employees,
        activeEmployees=active_employees,
        onLeaveToday=0,
        pendingApprovals=0,
        newHiresThisMonth=0,
        attendanceRate=100.0
    )
