import { motion } from 'framer-motion';
import { CheckCircle2, XCircle, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { ApprovalRequest } from '@/types/hris';
import { cn } from '@/lib/utils';

interface ApprovalCardProps {
  approval: ApprovalRequest;
  onApprove?: (id: string) => void;
  onReject?: (id: string) => void;
  delay?: number;
}

const typeLabels = {
  leave: 'Leave Request',
  attendance: 'Attendance',
  overtime: 'Overtime',
  expense: 'Expense',
};

const typeColors = {
  leave: 'bg-info/10 text-info',
  attendance: 'bg-warning/10 text-warning',
  overtime: 'bg-accent/10 text-accent',
  expense: 'bg-success/10 text-success',
};

export function ApprovalCard({ approval, onApprove, onReject, delay = 0 }: ApprovalCardProps) {
  const initials = approval.requester 
    ? `${approval.requester.firstName[0]}${approval.requester.lastName[0]}`
    : 'UN';

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3, delay }}
      className="flex items-center gap-4 p-4 rounded-lg border bg-card hover:shadow-card transition-shadow"
    >
      <Avatar className="h-10 w-10 border-2 border-muted">
        <AvatarFallback className="bg-muted text-muted-foreground text-sm font-medium">
          {initials}
        </AvatarFallback>
      </Avatar>

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <p className="font-medium text-foreground truncate">
            {approval.requester?.firstName} {approval.requester?.lastName}
          </p>
          <Badge className={cn('text-xs', typeColors[approval.type])}>
            {typeLabels[approval.type]}
          </Badge>
        </div>
        <p className="text-sm text-muted-foreground mt-0.5 truncate">
          {approval.notes || `${typeLabels[approval.type]} request pending`}
        </p>
        <div className="flex items-center gap-1 mt-1 text-xs text-muted-foreground">
          <Clock className="h-3 w-3" />
          <span>{new Date(approval.createdAt).toLocaleDateString()}</span>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <Button
          size="sm"
          variant="outline"
          className="h-8 px-3 text-destructive hover:bg-destructive hover:text-destructive-foreground"
          onClick={() => onReject?.(approval.id)}
        >
          <XCircle className="h-4 w-4 mr-1" />
          Reject
        </Button>
        <Button
          size="sm"
          className="h-8 px-3 bg-success hover:bg-success/90 text-success-foreground"
          onClick={() => onApprove?.(approval.id)}
        >
          <CheckCircle2 className="h-4 w-4 mr-1" />
          Approve
        </Button>
      </div>
    </motion.div>
  );
}
