import { Users, UserCheck, CalendarOff, Clock, UserPlus, TrendingUp } from 'lucide-react';
import { MainLayout } from '@/components/layout/MainLayout';
import { StatsCard } from '@/components/dashboard/StatsCard';
import { ApprovalCard } from '@/components/dashboard/ApprovalCard';
import { AttendanceChart } from '@/components/dashboard/AttendanceChart';
import { DepartmentChart } from '@/components/dashboard/DepartmentChart';
import { UpcomingLeaves } from '@/components/dashboard/UpcomingLeaves';
import { RecentActivity } from '@/components/dashboard/RecentActivity';
import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { 
  attendanceSummary, 
  departmentHeadcount,
} from '@/data/mockData';
import { useToast } from '@/hooks/use-toast';

export default function Dashboard() {
  const { toast } = useToast();

  const { data: dashboardStats } = useQuery({
    queryKey: ['dashboardStats'],
    queryFn: api.getDashboardStats
  });

  const { data: pendingApprovals = [] } = useQuery({
    queryKey: ['approvals'],
    queryFn: api.getApprovals
  });

  const { data: leaveRequests = [] } = useQuery({
    queryKey: ['leaveRequests'],
    queryFn: api.getLeaveRequests
  });

  const { data: todayAttendance = [] } = useQuery({
    queryKey: ['todayAttendance'],
    queryFn: api.getAttendance
  });

  const handleApprove = (id: string) => {
    toast({
      title: 'Request Approved',
      description: 'The request has been approved successfully.',
    });
  };

  const handleReject = (id: string) => {
    toast({
      title: 'Request Rejected',
      description: 'The request has been rejected.',
      variant: 'destructive',
    });
  };

  return (
    <MainLayout 
      title="Dashboard" 
      subtitle={`Welcome back! Here's what's happening today.`}
    >
      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 mb-6">
        <StatsCard
          title="Total Employees"
          value={dashboardStats?.totalEmployees || 0}
          icon={Users}
          delay={0}
        />
        <StatsCard
          title="Active"
          value={dashboardStats?.activeEmployees || 0}
          icon={UserCheck}
          variant="success"
          delay={0.05}
        />
        <StatsCard
          title="On Leave Today"
          value={dashboardStats?.onLeaveToday || 0}
          icon={CalendarOff}
          variant="warning"
          delay={0.1}
        />
        <StatsCard
          title="Pending Approvals"
          value={dashboardStats?.pendingApprovals || 0}
          icon={Clock}
          variant="accent"
          delay={0.15}
        />
        <StatsCard
          title="New Hires"
          value={dashboardStats?.newHiresThisMonth || 0}
          icon={UserPlus}
          trend={{ value: 12, isPositive: true }}
          delay={0.2}
        />
        <StatsCard
          title="Attendance Rate"
          value={`${dashboardStats?.attendanceRate || 0}%`}
          icon={TrendingUp}
          trend={{ value: 2.5, isPositive: true }}
          delay={0.25}
        />
      </div>

      {/* Main Content Grid */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Left Column - Approvals */}
        <div className="lg:col-span-2 space-y-6">
          <div className="rounded-xl border bg-card p-6 shadow-card">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-foreground">Pending Approvals</h3>
              <span className="text-sm text-muted-foreground">
                {pendingApprovals.length} pending
              </span>
            </div>
            <div className="space-y-3">
              {pendingApprovals.map((approval, index) => (
                <ApprovalCard
                  key={approval.id}
                  approval={approval}
                  onApprove={handleApprove}
                  onReject={handleReject}
                  delay={index * 0.1}
                />
              ))}
            </div>
          </div>

          {/* Charts Row */}
          <div className="grid gap-6 md:grid-cols-2">
            <AttendanceChart data={attendanceSummary} />
            <DepartmentChart data={departmentHeadcount} />
          </div>
        </div>

        {/* Right Column - Sidebar widgets */}
        <div className="space-y-6">
          <UpcomingLeaves leaves={leaveRequests} />
          <RecentActivity attendance={todayAttendance} />
        </div>
      </div>
    </MainLayout>
  );
}
