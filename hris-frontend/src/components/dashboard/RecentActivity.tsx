import { motion } from 'framer-motion';
import { Attendance } from '@/types/hris';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

interface RecentActivityProps {
  attendance: Attendance[];
}

const statusStyles = {
  present: 'status-badge-success',
  absent: 'status-badge-error',
  late: 'status-badge-warning',
  'half-day': 'status-badge-info',
  leave: 'status-badge-neutral',
};

export function RecentActivity({ attendance }: RecentActivityProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.3 }}
      className="rounded-xl border bg-card p-6 shadow-card"
    >
      <h3 className="text-lg font-semibold text-foreground mb-4">Recent Clock-ins</h3>
      
      <div className="space-y-3">
        {attendance.slice(0, 6).map((record) => {
          const initials = record.employee 
            ? `${record.employee.firstName[0]}${record.employee.lastName[0]}`
            : 'UN';
          
          return (
            <div 
              key={record.id}
              className="flex items-center gap-3"
            >
              <Avatar className="h-8 w-8">
                <AvatarFallback className="bg-muted text-muted-foreground text-xs">
                  {initials}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground truncate">
                  {record.employee?.firstName} {record.employee?.lastName}
                </p>
                <p className="text-xs text-muted-foreground">
                  {record.employee?.position?.title || record.employee?.department?.name}
                </p>
              </div>
              <div className="text-right">
                {record.clockIn ? (
                  <p className="text-sm font-medium text-foreground">{record.clockIn}</p>
                ) : (
                  <span className={cn('status-badge', statusStyles[record.status])}>
                    {record.status}
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </motion.div>
  );
}
