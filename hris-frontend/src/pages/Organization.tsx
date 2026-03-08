import { motion } from 'framer-motion';
import { Building2, Users, ChevronRight, Plus } from 'lucide-react';
import { MainLayout } from '@/components/layout/MainLayout';
import { Button } from '@/components/ui/button';
import { departments } from '@/data/mockData';

export default function Organization() {
  return (
    <MainLayout 
      title="Organization" 
      subtitle="Manage your company structure"
    >
      {/* Header Actions */}
      <div className="flex justify-between items-center mb-6">
        <div className="flex gap-2">
          <Button variant="outline">
            <Building2 className="h-4 w-4 mr-2" />
            Departments
          </Button>
          <Button variant="outline">
            Positions
          </Button>
          <Button variant="outline">
            Job Levels
          </Button>
        </div>
        <Button className="bg-accent hover:bg-accent/90 text-accent-foreground">
          <Plus className="h-4 w-4 mr-2" />
          Add Department
        </Button>
      </div>

      {/* Organization Tree */}
      <div className="rounded-xl border bg-card p-6 shadow-card mb-6">
        <h3 className="text-lg font-semibold text-foreground mb-6">Organization Structure</h3>
        
        <div className="flex justify-center">
          <OrgNode 
            name="Acme Corporation" 
            role="Company" 
            isRoot 
          />
        </div>

        <div className="flex justify-center mt-8">
          <div className="h-8 w-px bg-border" />
        </div>

        <div className="flex flex-wrap justify-center gap-6 mt-4">
          {departments.slice(0, 4).map((dept, index) => (
            <motion.div
              key={dept.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
            >
              <OrgNode 
                name={dept.name} 
                role="Department"
                count={dept.employeeCount}
              />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Departments List */}
      <div className="rounded-xl border bg-card shadow-card overflow-hidden">
        <div className="p-4 border-b bg-muted/30">
          <h3 className="font-semibold text-foreground">All Departments</h3>
        </div>
        <div className="divide-y">
          {departments.map((dept, index) => (
            <motion.div
              key={dept.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              className="flex items-center justify-between p-4 hover:bg-muted/50 transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-4">
                <div className="h-10 w-10 rounded-lg bg-accent/10 flex items-center justify-center">
                  <Building2 className="h-5 w-5 text-accent" />
                </div>
                <div>
                  <p className="font-medium text-foreground">{dept.name}</p>
                  <p className="text-sm text-muted-foreground">Code: {dept.code}</p>
                </div>
              </div>
              <div className="flex items-center gap-6">
                <div className="text-right">
                  <p className="text-sm font-medium text-foreground">{dept.employeeCount}</p>
                  <p className="text-xs text-muted-foreground">employees</p>
                </div>
                <ChevronRight className="h-4 w-4 text-muted-foreground" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </MainLayout>
  );
}

function OrgNode({ 
  name, 
  role, 
  count,
  isRoot = false 
}: { 
  name: string; 
  role: string; 
  count?: number;
  isRoot?: boolean;
}) {
  return (
    <div className={`
      rounded-xl border-2 p-4 min-w-[180px] text-center transition-all
      ${isRoot 
        ? 'bg-primary text-primary-foreground border-primary' 
        : 'bg-card border-border hover:border-accent hover:shadow-md'
      }
    `}>
      <p className={`font-semibold ${isRoot ? '' : 'text-foreground'}`}>{name}</p>
      <p className={`text-sm ${isRoot ? 'text-primary-foreground/70' : 'text-muted-foreground'}`}>
        {role}
      </p>
      {count !== undefined && (
        <div className="flex items-center justify-center gap-1 mt-2 text-xs text-muted-foreground">
          <Users className="h-3 w-3" />
          <span>{count} members</span>
        </div>
      )}
    </div>
  );
}
