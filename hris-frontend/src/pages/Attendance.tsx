import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Clock, 
  LogIn, 
  LogOut, 
  Calendar,
  Download,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { MainLayout } from '@/components/layout/MainLayout';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { todayAttendance, attendanceSummary } from '@/data/mockData';
import { cn } from '@/lib/utils';
import { AttendanceStatus } from '@/types/hris';
import { useToast } from '@/hooks/use-toast';

const statusStyles: Record<AttendanceStatus, string> = {
  present: 'status-badge-success',
  absent: 'status-badge-error',
  late: 'status-badge-warning',
  'half-day': 'status-badge-info',
  leave: 'status-badge-neutral',
};

export default function Attendance() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const { toast } = useToast();

  const handleClockIn = () => {
    toast({
      title: 'Clocked In',
      description: `You clocked in at ${new Date().toLocaleTimeString()}`,
    });
  };

  const handleClockOut = () => {
    toast({
      title: 'Clocked Out',
      description: `You clocked out at ${new Date().toLocaleTimeString()}`,
    });
  };

  return (
    <MainLayout 
      title="Attendance" 
      subtitle="Track and manage employee attendance"
    >
      {/* Clock In/Out Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-xl border bg-gradient-to-r from-primary to-primary/80 p-6 mb-6 text-primary-foreground"
      >
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="h-16 w-16 rounded-full bg-white/10 flex items-center justify-center">
              <Clock className="h-8 w-8" />
            </div>
            <div>
              <p className="text-sm opacity-80">Current Time</p>
              <p className="text-3xl font-bold">
                {currentDate.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
              </p>
              <p className="text-sm opacity-80">
                {currentDate.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}
              </p>
            </div>
          </div>
          
          <div className="flex gap-3">
            <Button 
              size="lg" 
              variant="secondary"
              className="bg-white/20 hover:bg-white/30 text-white border-0"
              onClick={handleClockIn}
            >
              <LogIn className="h-5 w-5 mr-2" />
              Clock In
            </Button>
            <Button 
              size="lg"
              variant="secondary"
              className="bg-white text-primary hover:bg-white/90"
              onClick={handleClockOut}
            >
              <LogOut className="h-5 w-5 mr-2" />
              Clock Out
            </Button>
          </div>
        </div>
      </motion.div>

      {/* Summary Stats */}
      <div className="grid gap-4 md:grid-cols-4 mb-6">
        {[
          { label: 'Present', value: attendanceSummary.present, color: 'text-success' },
          { label: 'Absent', value: attendanceSummary.absent, color: 'text-destructive' },
          { label: 'Late', value: attendanceSummary.late, color: 'text-warning' },
          { label: 'On Leave', value: attendanceSummary.onLeave, color: 'text-info' },
        ].map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="rounded-xl border bg-card p-4 shadow-card"
          >
            <p className="text-sm text-muted-foreground">{stat.label}</p>
            <p className={cn('text-3xl font-bold mt-1', stat.color)}>{stat.value}</p>
          </motion.div>
        ))}
      </div>

      {/* Date Navigation */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Button variant="outline" size="icon">
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-muted">
            <Calendar className="h-4 w-4 text-muted-foreground" />
            <span className="font-medium">
              {currentDate.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
            </span>
          </div>
          <Button variant="outline" size="icon">
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
        <Button variant="outline">
          <Download className="h-4 w-4 mr-2" />
          Export
        </Button>
      </div>

      {/* Attendance Table */}
      <div className="rounded-xl border bg-card shadow-card overflow-hidden">
        <table className="data-table">
          <thead>
            <tr>
              <th>Employee</th>
              <th>Department</th>
              <th>Clock In</th>
              <th>Clock Out</th>
              <th>Work Hours</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {todayAttendance.map((record, index) => {
              const initials = record.employee 
                ? `${record.employee.firstName[0]}${record.employee.lastName[0]}`
                : 'UN';
              
              return (
                <motion.tr
                  key={record.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <td>
                    <div className="flex items-center gap-3">
                      <Avatar className="h-8 w-8">
                        <AvatarFallback className="bg-muted text-muted-foreground text-xs">
                          {initials}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-medium text-foreground">
                          {record.employee?.firstName} {record.employee?.lastName}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {record.employee?.employeeId}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="text-muted-foreground">
                    {record.employee?.department?.name}
                  </td>
                  <td className="font-medium">
                    {record.clockIn || '—'}
                  </td>
                  <td className="font-medium">
                    {record.clockOut || '—'}
                  </td>
                  <td>
                    {record.workHours ? (
                      <span className="font-medium">{record.workHours}h</span>
                    ) : '—'}
                    {record.overtimeHours && (
                      <span className="text-accent ml-1 text-sm">
                        (+{record.overtimeHours}h OT)
                      </span>
                    )}
                  </td>
                  <td>
                    <span className={cn('status-badge', statusStyles[record.status])}>
                      {record.status}
                    </span>
                  </td>
                </motion.tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </MainLayout>
  );
}
