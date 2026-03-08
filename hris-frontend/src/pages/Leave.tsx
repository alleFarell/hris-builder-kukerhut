import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Plus, 
  Calendar,
  Clock,
  CheckCircle2,
  XCircle,
  AlertCircle
} from 'lucide-react';
import { MainLayout } from '@/components/layout/MainLayout';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { leaveRequests, leaveTypes, leaveBalances } from '@/data/mockData';
import { cn } from '@/lib/utils';
import { LeaveStatus } from '@/types/hris';

const statusStyles: Record<LeaveStatus, { class: string; icon: typeof Clock }> = {
  pending: { class: 'status-badge-warning', icon: Clock },
  approved: { class: 'status-badge-success', icon: CheckCircle2 },
  rejected: { class: 'status-badge-error', icon: XCircle },
  cancelled: { class: 'status-badge-neutral', icon: AlertCircle },
};

export default function Leave() {
  const [activeTab, setActiveTab] = useState('requests');

  return (
    <MainLayout 
      title="Leave Management" 
      subtitle="Manage leave requests and balances"
    >
      {/* Leave Balance Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-6">
        {leaveTypes.slice(0, 4).map((type, index) => {
          const balance = leaveBalances.find(b => b.leaveTypeId === type.id) || {
            entitled: type.defaultDays,
            used: 0,
            pending: 0,
            balance: type.defaultDays
          };
          const usedPercentage = (balance.used / balance.entitled) * 100;

          return (
            <motion.div
              key={type.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="rounded-xl border bg-card p-5 shadow-card"
            >
              <div className="flex items-center justify-between mb-3">
                <div 
                  className="h-3 w-3 rounded-full" 
                  style={{ backgroundColor: type.color }}
                />
                <span className="text-xs text-muted-foreground">{type.code}</span>
              </div>
              <h4 className="font-semibold text-foreground mb-1">{type.name}</h4>
              <div className="flex items-baseline gap-1 mb-3">
                <span className="text-2xl font-bold text-foreground">{balance.balance}</span>
                <span className="text-sm text-muted-foreground">/ {balance.entitled} days</span>
              </div>
              <Progress value={usedPercentage} className="h-2 mb-2" />
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>{balance.used} used</span>
                <span>{balance.pending} pending</span>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
        <div className="flex items-center justify-between">
          <TabsList>
            <TabsTrigger value="requests">Leave Requests</TabsTrigger>
            <TabsTrigger value="calendar">Calendar</TabsTrigger>
            <TabsTrigger value="policies">Policies</TabsTrigger>
          </TabsList>
          <Button className="bg-accent hover:bg-accent/90 text-accent-foreground">
            <Plus className="h-4 w-4 mr-2" />
            Request Leave
          </Button>
        </div>

        <TabsContent value="requests" className="space-y-4">
          <div className="rounded-xl border bg-card shadow-card overflow-hidden">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Employee</th>
                  <th>Leave Type</th>
                  <th>Duration</th>
                  <th>Dates</th>
                  <th>Reason</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {leaveRequests.map((request, index) => {
                  const initials = request.employee 
                    ? `${request.employee.firstName[0]}${request.employee.lastName[0]}`
                    : 'UN';
                  const StatusIcon = statusStyles[request.status].icon;
                  
                  return (
                    <motion.tr
                      key={request.id}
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
                              {request.employee?.firstName} {request.employee?.lastName}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              {request.employee?.department?.name}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td>
                        <div className="flex items-center gap-2">
                          <div 
                            className="h-2 w-2 rounded-full" 
                            style={{ backgroundColor: request.leaveType?.color }}
                          />
                          <span>{request.leaveType?.name}</span>
                        </div>
                      </td>
                      <td className="font-medium">
                        {request.totalDays} day{request.totalDays > 1 ? 's' : ''}
                      </td>
                      <td className="text-muted-foreground">
                        <div className="text-sm">
                          {new Date(request.startDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                          {' - '}
                          {new Date(request.endDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                        </div>
                      </td>
                      <td className="text-muted-foreground max-w-[200px] truncate">
                        {request.reason}
                      </td>
                      <td>
                        <span className={cn('status-badge inline-flex items-center gap-1', statusStyles[request.status].class)}>
                          <StatusIcon className="h-3 w-3" />
                          {request.status}
                        </span>
                      </td>
                      <td>
                        {request.status === 'pending' && (
                          <div className="flex gap-2">
                            <Button size="sm" variant="ghost" className="h-7 text-success hover:text-success">
                              Approve
                            </Button>
                            <Button size="sm" variant="ghost" className="h-7 text-destructive hover:text-destructive">
                              Reject
                            </Button>
                          </div>
                        )}
                      </td>
                    </motion.tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </TabsContent>

        <TabsContent value="calendar">
          <div className="rounded-xl border bg-card p-6 shadow-card">
            <div className="flex items-center justify-center h-[400px] text-muted-foreground">
              <Calendar className="h-12 w-12 mr-4 opacity-50" />
              <div>
                <p className="font-medium">Leave Calendar</p>
                <p className="text-sm">View team leave schedules in calendar format</p>
              </div>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="policies">
          <div className="grid gap-4 md:grid-cols-2">
            {leaveTypes.map((type, index) => (
              <motion.div
                key={type.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="rounded-xl border bg-card p-5 shadow-card"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div 
                    className="h-4 w-4 rounded-full" 
                    style={{ backgroundColor: type.color }}
                  />
                  <h4 className="font-semibold text-foreground">{type.name}</h4>
                  <Badge variant="outline" className="ml-auto">{type.code}</Badge>
                </div>
                <div className="space-y-2 text-sm text-muted-foreground">
                  <div className="flex justify-between">
                    <span>Default Days</span>
                    <span className="font-medium text-foreground">{type.defaultDays} days</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Carry Forward</span>
                    <span className="font-medium text-foreground">
                      {type.carryForward ? `Up to ${type.maxCarryForward} days` : 'No'}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </MainLayout>
  );
}
