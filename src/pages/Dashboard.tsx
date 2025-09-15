import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import MetricCard from "@/components/MetricCard";
import ApplicationTable from "@/components/ApplicationTable";
import { Server, Users, Database, Activity } from "lucide-react";

const Dashboard = () => {
  return (
    <div className="flex h-screen bg-background">
      {/* Sidebar */}
      <Sidebar />
      
      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        
        {/* Dashboard Content */}
        <main className="flex-1 overflow-auto p-6">
          <div className="max-w-7xl mx-auto space-y-6">
            {/* Header */}
            <div>
              <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
              <p className="text-muted-foreground">
                Overview of your cloud infrastructure and applications
              </p>
            </div>

            {/* Metrics Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <MetricCard
                title="Total Applications"
                value="12"
                change="+2 this month"
                changeType="positive"
                icon={Server}
              />
              <MetricCard
                title="Active Users"
                value="1,247"
                change="+18% from last month"
                changeType="positive"
                icon={Users}
              />
              <MetricCard
                title="Database Usage"
                value="847 MB"
                change="12% of limit"
                changeType="neutral"
                icon={Database}
              />
              <MetricCard
                title="Uptime"
                value="99.9%"
                change="Last 30 days"
                changeType="positive"
                icon={Activity}
              />
            </div>

            {/* Applications Table */}
            <ApplicationTable />
          </div>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;