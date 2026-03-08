import { motion } from 'framer-motion';
import { 
  Building2, 
  Users, 
  Shield, 
  Bell,
  Palette,
  Database,
  Key,
  ChevronRight
} from 'lucide-react';
import { MainLayout } from '@/components/layout/MainLayout';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

const settingsSections = [
  { icon: Building2, label: 'Company Profile', description: 'Manage company information and branding' },
  { icon: Users, label: 'User Management', description: 'Manage users, roles, and permissions' },
  { icon: Shield, label: 'Security', description: 'Configure security and access settings' },
  { icon: Bell, label: 'Notifications', description: 'Manage email and push notifications' },
  { icon: Palette, label: 'Appearance', description: 'Customize the look and feel' },
  { icon: Database, label: 'Data & Backup', description: 'Manage data exports and backups' },
  { icon: Key, label: 'API & Integrations', description: 'Manage API keys and integrations' },
];

export default function Settings() {
  return (
    <MainLayout 
      title="Settings" 
      subtitle="Configure your HRIS system"
    >
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Settings Navigation */}
        <div className="lg:col-span-1 space-y-2">
          {settingsSections.map((section, index) => (
            <motion.div
              key={section.label}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
              className="flex items-center gap-4 p-4 rounded-xl border bg-card hover:shadow-card transition-all cursor-pointer group"
            >
              <div className="h-10 w-10 rounded-lg bg-muted flex items-center justify-center group-hover:bg-accent/10 transition-colors">
                <section.icon className="h-5 w-5 text-muted-foreground group-hover:text-accent transition-colors" />
              </div>
              <div className="flex-1">
                <p className="font-medium text-foreground">{section.label}</p>
                <p className="text-sm text-muted-foreground">{section.description}</p>
              </div>
              <ChevronRight className="h-4 w-4 text-muted-foreground" />
            </motion.div>
          ))}
        </div>

        {/* Settings Content */}
        <div className="lg:col-span-2">
          <Tabs defaultValue="company" className="space-y-6">
            <TabsList className="w-full justify-start">
              <TabsTrigger value="company">Company</TabsTrigger>
              <TabsTrigger value="users">Users & Roles</TabsTrigger>
              <TabsTrigger value="notifications">Notifications</TabsTrigger>
            </TabsList>

            <TabsContent value="company" className="space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="rounded-xl border bg-card p-6 shadow-card"
              >
                <h3 className="text-lg font-semibold text-foreground mb-6">Company Information</h3>
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="companyName">Company Name</Label>
                    <Input id="companyName" defaultValue="Acme Corporation" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="legalName">Legal Entity Name</Label>
                    <Input id="legalName" defaultValue="Acme Corp. Inc." />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="taxId">Tax ID / Registration Number</Label>
                    <Input id="taxId" defaultValue="XX-XXXXXXX" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="industry">Industry</Label>
                    <Select defaultValue="technology">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="technology">Technology</SelectItem>
                        <SelectItem value="finance">Finance</SelectItem>
                        <SelectItem value="healthcare">Healthcare</SelectItem>
                        <SelectItem value="retail">Retail</SelectItem>
                        <SelectItem value="manufacturing">Manufacturing</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2 md:col-span-2">
                    <Label htmlFor="address">Address</Label>
                    <Input id="address" defaultValue="123 Business Ave, Suite 100" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="city">City</Label>
                    <Input id="city" defaultValue="San Francisco" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="country">Country</Label>
                    <Select defaultValue="us">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="us">United States</SelectItem>
                        <SelectItem value="uk">United Kingdom</SelectItem>
                        <SelectItem value="ca">Canada</SelectItem>
                        <SelectItem value="au">Australia</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="flex justify-end mt-6">
                  <Button className="bg-accent hover:bg-accent/90 text-accent-foreground">
                    Save Changes
                  </Button>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="rounded-xl border bg-card p-6 shadow-card"
              >
                <h3 className="text-lg font-semibold text-foreground mb-6">Working Hours</h3>
                <div className="grid gap-4 md:grid-cols-3">
                  <div className="space-y-2">
                    <Label htmlFor="workStart">Work Start Time</Label>
                    <Input id="workStart" type="time" defaultValue="09:00" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="workEnd">Work End Time</Label>
                    <Input id="workEnd" type="time" defaultValue="17:00" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="timezone">Timezone</Label>
                    <Select defaultValue="pst">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="pst">Pacific Time (PST)</SelectItem>
                        <SelectItem value="est">Eastern Time (EST)</SelectItem>
                        <SelectItem value="utc">UTC</SelectItem>
                        <SelectItem value="gmt">GMT</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </motion.div>
            </TabsContent>

            <TabsContent value="users" className="space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="rounded-xl border bg-card p-6 shadow-card"
              >
                <h3 className="text-lg font-semibold text-foreground mb-6">System Roles</h3>
                <div className="space-y-4">
                  {[
                    { role: 'HR Admin', desc: 'Full access to all HR functions', users: 3 },
                    { role: 'Manager', desc: 'Approve requests, view team data', users: 12 },
                    { role: 'Employee', desc: 'Self-service access', users: 110 },
                  ].map((role) => (
                    <div 
                      key={role.role}
                      className="flex items-center justify-between p-4 rounded-lg bg-muted/50"
                    >
                      <div>
                        <p className="font-medium text-foreground">{role.role}</p>
                        <p className="text-sm text-muted-foreground">{role.desc}</p>
                      </div>
                      <div className="flex items-center gap-4">
                        <span className="text-sm text-muted-foreground">{role.users} users</span>
                        <Button variant="outline" size="sm">Configure</Button>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </TabsContent>

            <TabsContent value="notifications" className="space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="rounded-xl border bg-card p-6 shadow-card"
              >
                <h3 className="text-lg font-semibold text-foreground mb-6">Email Notifications</h3>
                <div className="space-y-4">
                  {[
                    { label: 'Leave request submitted', enabled: true },
                    { label: 'Leave request approved/rejected', enabled: true },
                    { label: 'Payroll processed', enabled: true },
                    { label: 'New employee onboarded', enabled: false },
                    { label: 'Attendance anomalies', enabled: true },
                  ].map((notification) => (
                    <div 
                      key={notification.label}
                      className="flex items-center justify-between py-3 border-b last:border-b-0"
                    >
                      <span className="text-foreground">{notification.label}</span>
                      <Switch defaultChecked={notification.enabled} />
                    </div>
                  ))}
                </div>
              </motion.div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </MainLayout>
  );
}
