import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  TrendingUp, 
  Users, 
  Activity, 
  DollarSign,
  Download,
  Calendar,
  BarChart3,
  PieChart,
  LineChart
} from "lucide-react";

const metrics = [
  {
    title: "Total Revenue",
    value: "$45,231",
    change: "+20.1%",
    changeType: "positive" as const,
    icon: DollarSign
  },
  {
    title: "Active Users", 
    value: "2,350",
    change: "+18.2%",
    changeType: "positive" as const,
    icon: Users
  },
  {
    title: "System Uptime",
    value: "99.9%",
    change: "+0.1%", 
    changeType: "positive" as const,
    icon: Activity
  },
  {
    title: "Growth Rate",
    value: "12.5%",
    change: "+2.3%",
    changeType: "positive" as const,
    icon: TrendingUp
  }
];

const topApplications = [
  {
    name: "E-commerce Portal",
    users: 1247,
    usage: 89,
    revenue: "$18,450"
  },
  {
    name: "CRM System", 
    users: 856,
    usage: 76,
    revenue: "$12,340"
  },
  {
    name: "HR Management",
    users: 623,
    usage: 68,
    revenue: "$8,920"
  },
  {
    name: "Analytics Dashboard",
    users: 445,
    usage: 52,
    revenue: "$5,521"
  }
];

const recentActivity = [
  {
    action: "New application deployed",
    app: "E-commerce Portal v14.2.1",
    time: "2 hours ago",
    type: "deployment"
  },
  {
    action: "User surge detected",
    app: "CRM System",
    time: "4 hours ago", 
    type: "alert"
  },
  {
    action: "Backup completed",
    app: "All applications",
    time: "6 hours ago",
    type: "system"
  },
  {
    action: "Performance optimization",
    app: "Analytics Dashboard",
    time: "8 hours ago",
    type: "maintenance"
  }
];

export default function Analytics() {
  return (
    <div className="flex h-screen bg-background">
      <Sidebar />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        
        <main className="flex-1 overflow-auto p-6">
          <div className="max-w-7xl mx-auto space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <h1 className="text-2xl font-bold text-foreground">Analytics</h1>
                <p className="text-muted-foreground">
                  Performance insights and business metrics
                </p>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm">
                  <Calendar className="w-4 h-4 mr-2" />
                  Last 30 days
                </Button>
                <Button variant="outline" size="sm">
                  <Download className="w-4 h-4 mr-2" />
                  Export
                </Button>
              </div>
            </div>

            {/* Key Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {metrics.map((metric, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div className="space-y-2">
                        <p className="text-sm font-medium text-muted-foreground">{metric.title}</p>
                        <p className="text-2xl font-bold text-foreground">{metric.value}</p>
                        <p className="text-sm text-success">
                          {metric.change} from last month
                        </p>
                      </div>
                      <div className="p-3 bg-primary/10 rounded-lg">
                        <metric.icon className="w-6 h-6 text-primary" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Charts Row */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Usage Trends */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <LineChart className="w-5 h-5" />
                    Usage Trends
                  </CardTitle>
                  <CardDescription>
                    Application usage over the last 30 days
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-64 bg-muted/30 rounded-lg flex items-center justify-center">
                    <div className="text-center text-muted-foreground">
                      <BarChart3 className="w-12 h-12 mx-auto mb-2 opacity-50" />
                      <p>Chart visualization would go here</p>
                      <p className="text-sm">Line chart showing usage trends</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Revenue Distribution */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <PieChart className="w-5 h-5" />
                    Revenue Distribution
                  </CardTitle>
                  <CardDescription>
                    Revenue breakdown by application
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-64 bg-muted/30 rounded-lg flex items-center justify-center">
                    <div className="text-center text-muted-foreground">
                      <PieChart className="w-12 h-12 mx-auto mb-2 opacity-50" />
                      <p>Chart visualization would go here</p>
                      <p className="text-sm">Pie chart showing revenue split</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Bottom Row */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Top Applications */}
              <Card>
                <CardHeader>
                  <CardTitle>Top Applications</CardTitle>
                  <CardDescription>
                    Applications ranked by user engagement
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {topApplications.map((app, index) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-1">
                            <span className="font-medium text-foreground">{app.name}</span>
                            <span className="text-sm font-medium text-foreground">{app.revenue}</span>
                          </div>
                          <div className="flex items-center justify-between text-sm text-muted-foreground">
                            <span>{app.users} users</span>
                            <span>{app.usage}% usage</span>
                          </div>
                          <div className="w-full bg-muted mt-2 rounded-full h-2">
                            <div 
                              className="bg-primary h-2 rounded-full transition-all duration-300" 
                              style={{ width: `${app.usage}%` }}
                            />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Recent Activity */}
              <Card>
                <CardHeader>
                  <CardTitle>Recent Activity</CardTitle>
                  <CardDescription>
                    Latest system events and updates
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {recentActivity.map((activity, index) => (
                      <div key={index} className="flex items-start gap-3 p-3 bg-muted/30 rounded-lg">
                        <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-foreground">
                            {activity.action}
                          </p>
                          <p className="text-sm text-muted-foreground truncate">
                            {activity.app}
                          </p>
                          <div className="flex items-center gap-2 mt-1">
                            <Badge variant="outline" className="text-xs">
                              {activity.type}
                            </Badge>
                            <span className="text-xs text-muted-foreground">
                              {activity.time}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Performance Summary */}
            <Card>
              <CardHeader>
                <CardTitle>Performance Summary</CardTitle>
                <CardDescription>
                  Overall system health and performance metrics
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-success mb-2">99.9%</div>
                    <div className="text-sm text-muted-foreground">Average Uptime</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-foreground mb-2">1.2s</div>
                    <div className="text-sm text-muted-foreground">Avg Response Time</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-primary mb-2">2.4TB</div>
                    <div className="text-sm text-muted-foreground">Data Processed</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </div>
  );
}