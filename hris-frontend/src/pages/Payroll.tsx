import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  DollarSign, 
  Calendar,
  FileText,
  Lock,
  Download,
  ChevronRight,
  TrendingUp,
  Users
} from 'lucide-react';
import { MainLayout } from '@/components/layout/MainLayout';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { employees } from '@/data/mockData';
import { cn } from '@/lib/utils';

const payrollPeriods = [
  { id: '1', month: 'January 2024', status: 'draft', processed: 0, total: 125 },
  { id: '2', month: 'December 2023', status: 'locked', processed: 125, total: 125 },
  { id: '3', month: 'November 2023', status: 'locked', processed: 123, total: 123 },
];

const salaryComponents = [
  { name: 'Basic Salary', type: 'earning', amount: 850000 },
  { name: 'Housing Allowance', type: 'earning', amount: 120000 },
  { name: 'Transport Allowance', type: 'earning', amount: 50000 },
  { name: 'Medical Allowance', type: 'earning', amount: 30000 },
  { name: 'Tax Deduction', type: 'deduction', amount: 125000 },
  { name: 'Social Security', type: 'deduction', amount: 45000 },
  { name: 'Health Insurance', type: 'deduction', amount: 25000 },
];

export default function Payroll() {
  const [activeTab, setActiveTab] = useState('periods');

  const totalEarnings = salaryComponents
    .filter(c => c.type === 'earning')
    .reduce((sum, c) => sum + c.amount, 0);
  
  const totalDeductions = salaryComponents
    .filter(c => c.type === 'deduction')
    .reduce((sum, c) => sum + c.amount, 0);

  const netPay = totalEarnings - totalDeductions;

  return (
    <MainLayout 
      title="Payroll" 
      subtitle="Manage payroll processing and salary calculations"
    >
      {/* Summary Cards */}
      <div className="grid gap-4 md:grid-cols-4 mb-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-xl border bg-gradient-to-br from-accent/10 to-accent/5 p-5 shadow-card"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Total Payroll</p>
              <p className="text-2xl font-bold text-foreground mt-1">$1.25M</p>
              <p className="text-xs text-success flex items-center mt-1">
                <TrendingUp className="h-3 w-3 mr-1" />
                +2.5% from last month
              </p>
            </div>
            <div className="h-12 w-12 rounded-lg bg-accent/20 flex items-center justify-center">
              <DollarSign className="h-6 w-6 text-accent" />
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="rounded-xl border bg-card p-5 shadow-card"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Employees</p>
              <p className="text-2xl font-bold text-foreground mt-1">125</p>
              <p className="text-xs text-muted-foreground mt-1">Active this period</p>
            </div>
            <div className="h-12 w-12 rounded-lg bg-muted flex items-center justify-center">
              <Users className="h-6 w-6 text-muted-foreground" />
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="rounded-xl border bg-card p-5 shadow-card"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Current Period</p>
              <p className="text-2xl font-bold text-foreground mt-1">Jan 2024</p>
              <p className="text-xs text-warning mt-1">Draft - Not locked</p>
            </div>
            <div className="h-12 w-12 rounded-lg bg-muted flex items-center justify-center">
              <Calendar className="h-6 w-6 text-muted-foreground" />
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="rounded-xl border bg-card p-5 shadow-card"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Processing</p>
              <p className="text-2xl font-bold text-foreground mt-1">0%</p>
              <Progress value={0} className="h-2 mt-2 w-24" />
            </div>
            <div className="h-12 w-12 rounded-lg bg-muted flex items-center justify-center">
              <FileText className="h-6 w-6 text-muted-foreground" />
            </div>
          </div>
        </motion.div>
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
        <TabsList>
          <TabsTrigger value="periods">Payroll Periods</TabsTrigger>
          <TabsTrigger value="components">Salary Components</TabsTrigger>
          <TabsTrigger value="preview">Preview</TabsTrigger>
        </TabsList>

        <TabsContent value="periods" className="space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-lg font-semibold text-foreground">Payroll Periods</h3>
            <Button className="bg-accent hover:bg-accent/90 text-accent-foreground">
              Create New Period
            </Button>
          </div>

          <div className="rounded-xl border bg-card shadow-card overflow-hidden">
            {payrollPeriods.map((period, index) => (
              <motion.div
                key={period.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="flex items-center justify-between p-5 border-b last:border-b-0 hover:bg-muted/50 transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-4">
                  <div className={cn(
                    'h-10 w-10 rounded-lg flex items-center justify-center',
                    period.status === 'locked' ? 'bg-muted' : 'bg-warning/10'
                  )}>
                    {period.status === 'locked' ? (
                      <Lock className="h-5 w-5 text-muted-foreground" />
                    ) : (
                      <FileText className="h-5 w-5 text-warning" />
                    )}
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">{period.month}</p>
                    <p className="text-sm text-muted-foreground">
                      {period.processed} / {period.total} employees processed
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <Badge className={cn(
                    period.status === 'locked' 
                      ? 'status-badge-success' 
                      : 'status-badge-warning'
                  )}>
                    {period.status === 'locked' ? 'Locked' : 'Draft'}
                  </Badge>
                  <Progress 
                    value={(period.processed / period.total) * 100} 
                    className="w-24 h-2" 
                  />
                  <ChevronRight className="h-4 w-4 text-muted-foreground" />
                </div>
              </motion.div>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="components" className="space-y-4">
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Earnings */}
            <div className="rounded-xl border bg-card p-6 shadow-card">
              <h4 className="font-semibold text-foreground mb-4 flex items-center">
                <div className="h-3 w-3 rounded-full bg-success mr-2" />
                Earnings
              </h4>
              <div className="space-y-3">
                {salaryComponents
                  .filter(c => c.type === 'earning')
                  .map((component, index) => (
                    <div 
                      key={component.name}
                      className="flex items-center justify-between py-2 border-b last:border-b-0"
                    >
                      <span className="text-muted-foreground">{component.name}</span>
                      <span className="font-medium text-foreground">
                        ${component.amount.toLocaleString()}
                      </span>
                    </div>
                  ))}
                <div className="flex items-center justify-between pt-3 border-t-2">
                  <span className="font-semibold text-foreground">Total Earnings</span>
                  <span className="font-bold text-success text-lg">
                    ${totalEarnings.toLocaleString()}
                  </span>
                </div>
              </div>
            </div>

            {/* Deductions */}
            <div className="rounded-xl border bg-card p-6 shadow-card">
              <h4 className="font-semibold text-foreground mb-4 flex items-center">
                <div className="h-3 w-3 rounded-full bg-destructive mr-2" />
                Deductions
              </h4>
              <div className="space-y-3">
                {salaryComponents
                  .filter(c => c.type === 'deduction')
                  .map((component, index) => (
                    <div 
                      key={component.name}
                      className="flex items-center justify-between py-2 border-b last:border-b-0"
                    >
                      <span className="text-muted-foreground">{component.name}</span>
                      <span className="font-medium text-destructive">
                        -${component.amount.toLocaleString()}
                      </span>
                    </div>
                  ))}
                <div className="flex items-center justify-between pt-3 border-t-2">
                  <span className="font-semibold text-foreground">Total Deductions</span>
                  <span className="font-bold text-destructive text-lg">
                    -${totalDeductions.toLocaleString()}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Net Pay Summary */}
          <div className="rounded-xl border bg-gradient-to-r from-primary to-primary/80 p-6 text-primary-foreground">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm opacity-80">Net Pay (Total)</p>
                <p className="text-4xl font-bold mt-1">${netPay.toLocaleString()}</p>
              </div>
              <Button variant="secondary" className="bg-white/20 hover:bg-white/30 text-white">
                <Download className="h-4 w-4 mr-2" />
                Export Summary
              </Button>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="preview">
          <div className="rounded-xl border bg-card shadow-card overflow-hidden">
            <div className="p-4 border-b bg-muted/30 flex items-center justify-between">
              <h4 className="font-semibold text-foreground">Payroll Preview - January 2024</h4>
              <div className="flex gap-2">
                <Button variant="outline" size="sm">
                  <Download className="h-4 w-4 mr-2" />
                  Export
                </Button>
                <Button size="sm" className="bg-accent hover:bg-accent/90 text-accent-foreground">
                  <Lock className="h-4 w-4 mr-2" />
                  Lock Payroll
                </Button>
              </div>
            </div>
            <table className="data-table">
              <thead>
                <tr>
                  <th>Employee</th>
                  <th>Basic Salary</th>
                  <th>Allowances</th>
                  <th>Overtime</th>
                  <th>Deductions</th>
                  <th>Net Pay</th>
                </tr>
              </thead>
              <tbody>
                {employees.slice(0, 6).map((emp, index) => {
                  const baseSalary = emp.salary;
                  const allowances = Math.round(baseSalary * 0.2);
                  const overtime = index % 3 === 0 ? Math.round(baseSalary * 0.05) : 0;
                  const deductions = Math.round(baseSalary * 0.15);
                  const netPay = baseSalary + allowances + overtime - deductions;

                  return (
                    <motion.tr
                      key={emp.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: index * 0.05 }}
                    >
                      <td>
                        <div>
                          <p className="font-medium text-foreground">
                            {emp.firstName} {emp.lastName}
                          </p>
                          <p className="text-xs text-muted-foreground">{emp.employeeId}</p>
                        </div>
                      </td>
                      <td className="font-medium">${baseSalary.toLocaleString()}</td>
                      <td className="text-success">+${allowances.toLocaleString()}</td>
                      <td className="text-accent">
                        {overtime > 0 ? `+$${overtime.toLocaleString()}` : '—'}
                      </td>
                      <td className="text-destructive">-${deductions.toLocaleString()}</td>
                      <td className="font-bold text-foreground">${netPay.toLocaleString()}</td>
                    </motion.tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </TabsContent>
      </Tabs>
    </MainLayout>
  );
}
