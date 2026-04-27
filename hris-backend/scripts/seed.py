import asyncio
import os
import sys

# Add the parent directory to the path so we can import app modules
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from sqlalchemy import text
from sqlalchemy.ext.asyncio import AsyncSession
from app.database import engine, Base, AsyncSessionLocal
from app.models import Department, Position, Employee, LeaveType

async def seed_data():
    async with engine.begin() as conn:
        print("Dropping existing tables...")
        # Handle circular dependencies by dropping with CASCADE
        await conn.execute(text("DROP TABLE IF EXISTS audit_logs CASCADE"))
        await conn.execute(text("DROP TABLE IF EXISTS approval_requests CASCADE"))
        await conn.execute(text("DROP TABLE IF EXISTS leave_balances CASCADE"))
        await conn.execute(text("DROP TABLE IF EXISTS leave_requests CASCADE"))
        await conn.execute(text("DROP TABLE IF EXISTS leave_types CASCADE"))
        await conn.execute(text("DROP TABLE IF EXISTS attendances CASCADE"))
        await conn.execute(text("DROP TABLE IF EXISTS employees CASCADE"))
        await conn.execute(text("DROP TABLE IF EXISTS positions CASCADE"))
        await conn.execute(text("DROP TABLE IF EXISTS departments CASCADE"))
        
        print("Creating tables...")
        await conn.run_sync(Base.metadata.create_all)

    async with AsyncSessionLocal() as session:
        print("Seeding Departments...")
        depts = [
            Department(id='1', name='Engineering', code='ENG', employeeCount=45),
            Department(id='2', name='Human Resources', code='HR', employeeCount=8),
            Department(id='3', name='Finance', code='FIN', employeeCount=12),
            Department(id='4', name='Marketing', code='MKT', employeeCount=15),
            Department(id='5', name='Operations', code='OPS', employeeCount=20),
            Department(id='6', name='Sales', code='SLS', employeeCount=25),
        ]
        session.add_all(depts)
        
        print("Seeding Positions...")
        positions = [
            Position(id='1', title='Software Engineer', code='SE', departmentId='1', level=3, minSalary=60000, maxSalary=90000),
            Position(id='2', title='Senior Software Engineer', code='SSE', departmentId='1', level=4, minSalary=90000, maxSalary=130000),
            Position(id='3', title='Engineering Manager', code='EM', departmentId='1', level=5, minSalary=120000, maxSalary=160000),
            Position(id='4', title='HR Specialist', code='HRS', departmentId='2', level=3, minSalary=50000, maxSalary=70000),
            Position(id='5', title='HR Manager', code='HRM', departmentId='2', level=5, minSalary=80000, maxSalary=110000),
            Position(id='6', title='Financial Analyst', code='FA', departmentId='3', level=3, minSalary=55000, maxSalary=80000),
        ]
        session.add_all(positions)
        
        from datetime import date
        
        print("Seeding Employees...")
        employees = [
            Employee(id='1', employeeId='EMP001', firstName='Sarah', lastName='Johnson', email='sarah.johnson@company.com', phone='+1 555-0101', departmentId='1', positionId='3', employmentStatus='active', joinDate=date(2021,3,15), salary=145000),
            Employee(id='2', employeeId='EMP002', firstName='Michael', lastName='Chen', email='michael.chen@company.com', phone='+1 555-0102', departmentId='1', positionId='2', managerId='1', employmentStatus='active', joinDate=date(2022,6,1), salary=115000),
            Employee(id='3', employeeId='EMP003', firstName='Emily', lastName='Davis', email='emily.davis@company.com', phone='+1 555-0103', departmentId='2', positionId='5', employmentStatus='active', joinDate=date(2020,8,20), salary=95000),
            Employee(id='4', employeeId='EMP004', firstName='James', lastName='Wilson', email='james.wilson@company.com', phone='+1 555-0104', departmentId='1', positionId='1', managerId='2', employmentStatus='probation', joinDate=date(2024,1,2), salary=75000),
            Employee(id='5', employeeId='EMP005', firstName='Amanda', lastName='Martinez', email='amanda.martinez@company.com', phone='+1 555-0105', departmentId='4', positionId='1', employmentStatus='active', joinDate=date(2023,2,14), salary=68000),
            Employee(id='6', employeeId='EMP006', firstName='David', lastName='Thompson', email='david.thompson@company.com', phone='+1 555-0106', departmentId='3', positionId='6', employmentStatus='active', joinDate=date(2022,11,8), salary=72000),
            Employee(id='7', employeeId='EMP007', firstName='Jessica', lastName='Brown', email='jessica.brown@company.com', phone='+1 555-0107', departmentId='5', positionId='1', employmentStatus='contract', joinDate=date(2023,9,1), endDate=date(2024,8,31), salary=65000),
            Employee(id='8', employeeId='EMP008', firstName='Robert', lastName='Garcia', email='robert.garcia@company.com', phone='+1 555-0108', departmentId='6', positionId='1', employmentStatus='active', joinDate=date(2021,7,22), salary=82000),
        ]
        session.add_all(employees)
        
        print("Seeding Leave Types...")
        leave_types = [
            LeaveType(id='1', name='Annual Leave', code='AL', defaultDays=20, carryForward=True, maxCarryForward=5, color='#2563eb'),
            LeaveType(id='2', name='Sick Leave', code='SL', defaultDays=10, carryForward=False, maxCarryForward=0, color='#dc2626'),
            LeaveType(id='3', name='Personal Leave', code='PL', defaultDays=3, carryForward=False, maxCarryForward=0, color='#7c3aed'),
            LeaveType(id='4', name='Maternity Leave', code='ML', defaultDays=90, carryForward=False, maxCarryForward=0, color='#ec4899'),
            LeaveType(id='5', name='Paternity Leave', code='PTL', defaultDays=10, carryForward=False, maxCarryForward=0, color='#0891b2'),
        ]
        session.add_all(leave_types)
        
        await session.commit()
        print("Database seeding completed.")

if __name__ == "__main__":
    asyncio.run(seed_data())
