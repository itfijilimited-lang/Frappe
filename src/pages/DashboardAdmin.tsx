import { useState } from "react";
import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import { 
  Users, 
  Server, 
  CreditCard, 
  Activity,
  Plus,
  Settings,
  BarChart3,
  UserCheck,
  Shield,
  Database,
  CloudUpload,
  Zap
} from "lucide-react";

export default function DashboardAdmin() {
  const [activeServices, setActiveServices] = useState(24);
  const [totalUsers, setTotalUsers] = useState(156);
  const [monthlyRevenue, setMonthlyRevenue] = useState(45820);
  const { toast } = useToast();

  const handleServiceAction = (action: string, service?: string) => {
    toast({
      title: `${action} ${service || 'Service'}`,
      description: `Successfully ${action.toLowerCase()}ed ${service || 'service'}.`,
    });
    
    // Simulate state updates
    if (action === "Deploy") {
      setActiveServices(prev => prev + 1);
    }
  };

  const handleUserAction = (action: string, count?: number) => {
    toast({
      title: `${action} Users`,
      description: `${action} operation completed successfully.`,
    });
    
    if (action === "Add" && count) {
      setTotalUsers(prev => prev + count);
    }
  };

  const recentActivities = [
    { action: "New ERPNext instance deployed", client: "Pacific Enterprises", time: "2 minutes ago", type: "success" },
    { action: "Cloud migration completed", client: "Retail Solutions Ltd", time: "15 minutes ago", type: "success" },
    { action: "Security scan completed", client: "Manufacturing Plus", time: "1 hour ago", type: "warning" },
    { action: "Backup verified", client: "TechFlow IT", time: "2 hours ago", type: "success" },
  ];

  const serviceMetrics = [
    { name: "ERPNext Instances", count: 12, revenue: 18000, status: "healthy" },
    { name: "Cloud Hosting", count: 8, revenue: 15200, status: "healthy" },
    { name: "Security Services", count: 15, revenue: 9600, status: "warning" },
    { name: "Support Contracts", count: 23, revenue: 2820, status: "healthy" },
  ];

  return (
    <div className="flex h-screen bg-background">
      <Sidebar />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        
        <main className="flex-1 overflow-auto p-6">
          <div className="max-w-7xl mx-auto space-y-6">
            {/* Header */}
            <div className="flex justify-between items-center">
              <div>
                <h1 className="text-3xl font-bold text-foreground">Admin Dashboard</h1>
                <p className="text-muted-foreground">
                  Manage services, users, and monitor system performance
                </p>
              </div>
              <div className="flex gap-2">
                <Button 
                  onClick={() => handleServiceAction("Deploy", "New Service")}
                  className="flex items-center gap-2"
                >
                  <Plus className="w-4 h-4" />
                  Deploy Service
                </Button>
                <Button 
                  variant="outline"
                  onClick={() => handleUserAction("Add", 5)}
                  className="flex items-center gap-2"
                >
                  <UserCheck className="w-4 h-4" />
                  Manage Users
                </Button>
              </div>
            </div>

            {/* Key Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <Card className="hover:shadow-lg transition-shadow cursor-pointer" onClick={() => handleServiceAction("View", "Active Services")}>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Active Services</CardTitle>
                  <Server className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{activeServices}</div>
                  <p className="text-xs text-muted-foreground">
                    +2 from last month
                  </p>
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-shadow cursor-pointer" onClick={() => handleUserAction("View")}>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Users</CardTitle>
                  <Users className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{totalUsers}</div>
                  <p className="text-xs text-muted-foreground">
                    +12 from last month
                  </p>
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-shadow cursor-pointer">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Monthly Revenue</CardTitle>
                  <CreditCard className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">${monthlyRevenue.toLocaleString()}</div>
                  <p className="text-xs text-muted-foreground">
                    +18% from last month
                  </p>
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-shadow cursor-pointer">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">System Health</CardTitle>
                  <Activity className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-green-600">99.9%</div>
                  <p className="text-xs text-muted-foreground">
                    Uptime last 30 days
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Main Content Tabs */}
            <Tabs defaultValue="services" className="space-y-4">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="services">Services</TabsTrigger>
                <TabsTrigger value="users">Users</TabsTrigger>
                <TabsTrigger value="billing">Billing</TabsTrigger>
                <TabsTrigger value="system">System</TabsTrigger>
              </TabsList>

              <TabsContent value="services" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Server className="w-5 h-5" />
                      Service Management
                    </CardTitle>
                    <CardDescription>
                      Deploy, monitor, and manage client services
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {serviceMetrics.map((service, index) => (
                        <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                          <div className="space-y-1">
                            <p className="font-medium">{service.name}</p>
                            <p className="text-sm text-muted-foreground">{service.count} active instances</p>
                          </div>
                          <div className="text-right space-y-1">
                            <p className="font-medium">${service.revenue.toLocaleString()}/mo</p>
                            <Badge variant={service.status === "healthy" ? "default" : "secondary"}>
                              {service.status}
                            </Badge>
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="flex gap-2 mt-4">
                      <Button onClick={() => handleServiceAction("Deploy", "ERPNext")} className="flex items-center gap-2">
                        <CloudUpload className="w-4 h-4" />
                        Deploy ERPNext
                      </Button>
                      <Button 
                        variant="outline" 
                        onClick={() => handleServiceAction("Monitor", "All Services")}
                        className="flex items-center gap-2"
                      >
                        <BarChart3 className="w-4 h-4" />
                        View Analytics
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="users" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Users className="w-5 h-5" />
                      User Management
                    </CardTitle>
                    <CardDescription>
                      Manage user accounts, roles, and permissions
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex gap-2">
                        <Button onClick={() => handleUserAction("Create", 1)} className="flex items-center gap-2">
                          <Plus className="w-4 h-4" />
                          Add User
                        </Button>
                        <Button 
                          variant="outline" 
                          onClick={() => handleUserAction("Bulk Import", 10)}
                          className="flex items-center gap-2"
                        >
                          <UserCheck className="w-4 h-4" />
                          Bulk Import
                        </Button>
                        <Button 
                          variant="outline" 
                          onClick={() => handleUserAction("Audit")}
                          className="flex items-center gap-2"
                        >
                          <Shield className="w-4 h-4" />
                          Security Audit
                        </Button>
                      </div>
                      <div className="text-sm text-muted-foreground">
                        <p>Total active users: {totalUsers}</p>
                        <p>Admin users: 5</p>
                        <p>Client users: {totalUsers - 15}</p>
                        <p>Staff users: 10</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="billing" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <CreditCard className="w-5 h-5" />
                      Billing & Revenue
                    </CardTitle>
                    <CardDescription>
                      Monitor revenue, subscriptions, and payment status
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="grid grid-cols-3 gap-4 text-center">
                        <div className="p-4 border rounded-lg">
                          <p className="text-2xl font-bold text-green-600">${monthlyRevenue.toLocaleString()}</p>
                          <p className="text-sm text-muted-foreground">This Month</p>
                        </div>
                        <div className="p-4 border rounded-lg">
                          <p className="text-2xl font-bold">94%</p>
                          <p className="text-sm text-muted-foreground">Collection Rate</p>
                        </div>
                        <div className="p-4 border rounded-lg">
                          <p className="text-2xl font-bold">3</p>
                          <p className="text-sm text-muted-foreground">Overdue</p>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button className="flex items-center gap-2">
                          <BarChart3 className="w-4 h-4" />
                          Generate Report
                        </Button>
                        <Button variant="outline" className="flex items-center gap-2">
                          <CreditCard className="w-4 h-4" />
                          Process Payments
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="system" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Settings className="w-5 h-5" />
                      System Administration
                    </CardTitle>
                    <CardDescription>
                      System monitoring, backups, and maintenance
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <Button 
                          onClick={() => handleServiceAction("Backup", "System")}
                          className="flex items-center justify-center gap-2 h-16"
                        >
                          <Database className="w-5 h-5" />
                          Run Backup
                        </Button>
                        <Button 
                          variant="outline" 
                          onClick={() => handleServiceAction("Monitor", "Performance")}
                          className="flex items-center justify-center gap-2 h-16"
                        >
                          <Activity className="w-5 h-5" />
                          System Monitor
                        </Button>
                        <Button 
                          variant="outline" 
                          onClick={() => handleServiceAction("Optimize", "Performance")}
                          className="flex items-center justify-center gap-2 h-16"
                        >
                          <Zap className="w-5 h-5" />
                          Optimize
                        </Button>
                        <Button 
                          variant="outline" 
                          onClick={() => handleServiceAction("Scan", "Security")}
                          className="flex items-center justify-center gap-2 h-16"
                        >
                          <Shield className="w-5 h-5" />
                          Security Scan
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>

            {/* Recent Activity */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
                <CardDescription>Latest system and client activities</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {recentActivities.map((activity, index) => (
                    <div key={index} className="flex items-center justify-between p-3 border rounded-lg hover:bg-muted/30 transition-colors">
                      <div>
                        <p className="font-medium">{activity.action}</p>
                        <p className="text-sm text-muted-foreground">{activity.client}</p>
                      </div>
                      <div className="text-right">
                        <Badge variant={activity.type === "success" ? "default" : "secondary"}>
                          {activity.type}
                        </Badge>
                        <p className="text-xs text-muted-foreground mt-1">{activity.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </div>
  );
}