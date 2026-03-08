import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  CheckCircle2, 
  XCircle, 
  Clock,
  Filter,
  Calendar,
  Briefcase,
  DollarSign
} from 'lucide-react';
import { MainLayout } from '@/components/layout/MainLayout';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Textarea } from '@/components/ui/textarea';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { pendingApprovals, leaveRequests } from '@/data/mockData';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';

const typeIcons = {
  leave: Calendar,
  attendance: Clock,
  overtime: Briefcase,
  expense: DollarSign,
};

const typeColors = {
  leave: 'bg-info/10 text-info border-info/20',
  attendance: 'bg-warning/10 text-warning border-warning/20',
  overtime: 'bg-accent/10 text-accent border-accent/20',
  expense: 'bg-success/10 text-success border-success/20',
};

export default function Approvals() {
  const [activeTab, setActiveTab] = useState('pending');
  const [selectedApproval, setSelectedApproval] = useState<string | null>(null);
  const [rejectDialogOpen, setRejectDialogOpen] = useState(false);
  const [rejectReason, setRejectReason] = useState('');
  const { toast } = useToast();

  const handleApprove = (id: string) => {
    toast({
      title: 'Request Approved',
      description: 'The request has been approved and the requester has been notified.',
    });
  };

  const handleReject = () => {
    toast({
      title: 'Request Rejected',
      description: 'The request has been rejected and the requester has been notified.',
      variant: 'destructive',
    });
    setRejectDialogOpen(false);
    setRejectReason('');
    setSelectedApproval(null);
  };

  return (
    <MainLayout 
      title="Approvals" 
      subtitle="Review and manage pending requests"
    >
      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-4 mb-6">
        {[
          { label: 'Pending', value: 5, color: 'text-warning', bg: 'bg-warning/10' },
          { label: 'Approved Today', value: 3, color: 'text-success', bg: 'bg-success/10' },
          { label: 'Rejected Today', value: 1, color: 'text-destructive', bg: 'bg-destructive/10' },
          { label: 'Total This Month', value: 28, color: 'text-foreground', bg: 'bg-muted' },
        ].map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className={cn('rounded-xl border p-4 shadow-card', stat.bg)}
          >
            <p className="text-sm text-muted-foreground">{stat.label}</p>
            <p className={cn('text-3xl font-bold mt-1', stat.color)}>{stat.value}</p>
          </motion.div>
        ))}
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
        <div className="flex items-center justify-between">
          <TabsList>
            <TabsTrigger value="pending" className="relative">
              Pending
              <Badge className="ml-2 h-5 w-5 p-0 flex items-center justify-center text-xs bg-warning text-warning-foreground">
                {pendingApprovals.length}
              </Badge>
            </TabsTrigger>
            <TabsTrigger value="approved">Approved</TabsTrigger>
            <TabsTrigger value="rejected">Rejected</TabsTrigger>
            <TabsTrigger value="all">All</TabsTrigger>
          </TabsList>
          <Button variant="outline">
            <Filter className="h-4 w-4 mr-2" />
            Filter
          </Button>
        </div>

        <TabsContent value="pending" className="space-y-4">
          {pendingApprovals.map((approval, index) => {
            const initials = approval.requester 
              ? `${approval.requester.firstName[0]}${approval.requester.lastName[0]}`
              : 'UN';
            const TypeIcon = typeIcons[approval.type];
            const relatedLeave = approval.type === 'leave' 
              ? leaveRequests.find(l => l.id === approval.referenceId)
              : null;
            
            return (
              <motion.div
                key={approval.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="rounded-xl border bg-card p-6 shadow-card"
              >
                <div className="flex items-start justify-between">
                  <div className="flex gap-4">
                    <Avatar className="h-12 w-12 border-2 border-muted">
                      <AvatarFallback className="bg-accent/20 text-accent font-medium">
                        {initials}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="font-semibold text-foreground">
                          {approval.requester?.firstName} {approval.requester?.lastName}
                        </h4>
                        <Badge className={cn('border', typeColors[approval.type])}>
                          <TypeIcon className="h-3 w-3 mr-1" />
                          {approval.type.charAt(0).toUpperCase() + approval.type.slice(1)}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mt-0.5">
                        {approval.requester?.position?.title} • {approval.requester?.department?.name}
                      </p>
                      
                      {/* Request Details */}
                      <div className="mt-4 p-4 rounded-lg bg-muted/50">
                        {relatedLeave && (
                          <>
                            <div className="grid grid-cols-2 gap-4 text-sm">
                              <div>
                                <p className="text-muted-foreground">Leave Type</p>
                                <p className="font-medium text-foreground">{relatedLeave.leaveType?.name}</p>
                              </div>
                              <div>
                                <p className="text-muted-foreground">Duration</p>
                                <p className="font-medium text-foreground">{relatedLeave.totalDays} days</p>
                              </div>
                              <div>
                                <p className="text-muted-foreground">Start Date</p>
                                <p className="font-medium text-foreground">
                                  {new Date(relatedLeave.startDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                                </p>
                              </div>
                              <div>
                                <p className="text-muted-foreground">End Date</p>
                                <p className="font-medium text-foreground">
                                  {new Date(relatedLeave.endDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                                </p>
                              </div>
                            </div>
                            <div className="mt-3 pt-3 border-t">
                              <p className="text-muted-foreground text-sm">Reason</p>
                              <p className="text-foreground">{relatedLeave.reason}</p>
                            </div>
                          </>
                        )}
                        {approval.notes && !relatedLeave && (
                          <p className="text-foreground">{approval.notes}</p>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <div className="text-right mr-4">
                      <p className="text-xs text-muted-foreground">Submitted</p>
                      <p className="text-sm font-medium">
                        {new Date(approval.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                      </p>
                    </div>
                    <Button
                      variant="outline"
                      className="text-destructive hover:bg-destructive hover:text-destructive-foreground"
                      onClick={() => {
                        setSelectedApproval(approval.id);
                        setRejectDialogOpen(true);
                      }}
                    >
                      <XCircle className="h-4 w-4 mr-2" />
                      Reject
                    </Button>
                    <Button
                      className="bg-success hover:bg-success/90 text-success-foreground"
                      onClick={() => handleApprove(approval.id)}
                    >
                      <CheckCircle2 className="h-4 w-4 mr-2" />
                      Approve
                    </Button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </TabsContent>

        <TabsContent value="approved">
          <div className="rounded-xl border bg-card p-12 shadow-card text-center">
            <CheckCircle2 className="h-12 w-12 mx-auto text-success mb-4" />
            <p className="text-muted-foreground">No approved requests to show for today.</p>
          </div>
        </TabsContent>

        <TabsContent value="rejected">
          <div className="rounded-xl border bg-card p-12 shadow-card text-center">
            <XCircle className="h-12 w-12 mx-auto text-destructive mb-4" />
            <p className="text-muted-foreground">No rejected requests to show for today.</p>
          </div>
        </TabsContent>

        <TabsContent value="all">
          <div className="rounded-xl border bg-card p-12 shadow-card text-center">
            <Clock className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
            <p className="text-muted-foreground">View all historical approval records.</p>
          </div>
        </TabsContent>
      </Tabs>

      {/* Reject Dialog */}
      <Dialog open={rejectDialogOpen} onOpenChange={setRejectDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Reject Request</DialogTitle>
            <DialogDescription>
              Please provide a reason for rejecting this request. The requester will be notified.
            </DialogDescription>
          </DialogHeader>
          <Textarea
            placeholder="Enter rejection reason..."
            value={rejectReason}
            onChange={(e) => setRejectReason(e.target.value)}
            className="min-h-[100px]"
          />
          <DialogFooter>
            <Button variant="outline" onClick={() => setRejectDialogOpen(false)}>
              Cancel
            </Button>
            <Button 
              variant="destructive" 
              onClick={handleReject}
              disabled={!rejectReason.trim()}
            >
              Reject Request
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </MainLayout>
  );
}
