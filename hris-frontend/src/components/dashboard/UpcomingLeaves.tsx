import { motion } from 'framer-motion';
import { LeaveRequest } from '@/types/hris';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { CalendarDays } from 'lucide-react';

interface UpcomingLeavesProps {
  leaves: LeaveRequest[];
}

export function UpcomingLeaves({ leaves }: UpcomingLeavesProps) {
  const approvedLeaves = leaves.filter(l => l.status === 'approved');

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.2 }}
      className="rounded-xl border bg-card p-6 shadow-card"
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-foreground">Upcoming Leaves</h3>
        <CalendarDays className="h-5 w-5 text-muted-foreground" />
      </div>

      {approvedLeaves.length === 0 ? (
        <p className="text-sm text-muted-foreground text-center py-4">
          No upcoming leaves scheduled
        </p>
      ) : (
        <div className="space-y-3">
          {approvedLeaves.slice(0, 5).map((leave) => {
            const initials = leave.employee 
              ? `${leave.employee.firstName[0]}${leave.employee.lastName[0]}`
              : 'UN';
            
            return (
              <div 
                key={leave.id}
                className="flex items-center gap-3 p-3 rounded-lg bg-muted/30"
              >
                <Avatar className="h-8 w-8">
                  <AvatarFallback className="bg-accent/20 text-accent text-xs">
                    {initials}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground truncate">
                    {leave.employee?.firstName} {leave.employee?.lastName}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {leave.leaveType?.name} • {leave.totalDays} day{leave.totalDays > 1 ? 's' : ''}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-xs font-medium text-foreground">
                    {new Date(leave.startDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {new Date(leave.endDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </motion.div>
  );
}
