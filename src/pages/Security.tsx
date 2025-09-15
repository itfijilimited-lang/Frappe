import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { 
  Shield, 
  Lock, 
  Key, 
  Eye,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Globe,
  FileText,
  Settings,
  RefreshCw
} from "lucide-react";

const securityFeatures = [
  {
    title: "Two-Factor Authentication",
    description: "Require 2FA for all user accounts",
    enabled: true,
    icon: Lock
  },
  {
    title: "SSL/TLS Encryption",
    description: "End-to-end encryption for all data",
    enabled: true,
    icon: Shield
  },
  {
    title: "IP Whitelisting",
    description: "Restrict access to specific IP ranges",
    enabled: false,
    icon: Globe
  },
  {
    title: "Session Management",
    description: "Advanced session security controls",
    enabled: true,
    icon: Key
  },
  {
    title: "Audit Logging",
    description: "Complete activity and access logging",
    enabled: true,
    icon: FileText
  },
  {
    title: "Automated Backups",
    description: "Daily encrypted backups",
    enabled: true,
    icon: RefreshCw
  }
];

const securityAlerts = [
  {
    id: 1,
    type: "warning",
    title: "Suspicious Login Attempt",
    description: "Failed login from IP 192.168.1.100",
    time: "2 hours ago",
    status: "investigated"
  },
  {
    id: 2,
    type: "info", 
    title: "Security Patch Applied",
    description: "ERPNext security update v14.2.1 installed",
    time: "1 day ago",
    status: "resolved"
  },
  {
    id: 3,
    type: "success",
    title: "Backup Completed",
    description: "Daily encrypted backup successful",
    time: "6 hours ago", 
    status: "completed"
  },
  {
    id: 4,
    type: "warning",
    title: "Certificate Expiring Soon",
    description: "SSL certificate expires in 30 days",
    time: "1 day ago",
    status: "pending"
  }
];

const complianceStandards = [
  {
    name: "SOC 2 Type II",
    status: "compliant",
    description: "Security and availability controls"
  },
  {
    name: "GDPR",
    status: "compliant", 
    description: "European data protection regulation"
  },
  {
    name: "HIPAA",
    status: "in-progress",
    description: "Healthcare information privacy"
  },
  {
    name: "ISO 27001",
    status: "compliant",
    description: "Information security management"
  }
];

const accessLogs = [
  {
    user: "John Doe",
    action: "User login",
    ip: "192.168.1.50",
    location: "New York, US",
    time: "10 minutes ago",
    status: "success"
  },
  {
    user: "Sarah Johnson",
    action: "Data export",
    ip: "192.168.1.75", 
    location: "New York, US",
    time: "25 minutes ago",
    status: "success"
  },
  {
    user: "Unknown",
    action: "Failed login",
    ip: "192.168.1.100",
    location: "Unknown",
    time: "2 hours ago",
    status: "blocked"
  },
  {
    user: "Mike Chen",
    action: "Settings change",
    ip: "192.168.1.60",
    location: "New York, US", 
    time: "3 hours ago",
    status: "success"
  }
];

export default function Security() {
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
                <h1 className="text-2xl font-bold text-foreground">Security</h1>
                <p className="text-muted-foreground">
                  Security settings, monitoring, and compliance
                </p>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm">
                  <Eye className="w-4 h-4 mr-2" />
                  View Logs
                </Button>
                <Button size="sm">
                  <Settings className="w-4 h-4 mr-2" />
                  Security Settings
                </Button>
              </div>
            </div>

            {/* Security Status */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Security Score</p>
                      <p className="text-3xl font-bold text-success">95%</p>
                      <p className="text-sm text-success">Excellent</p>
                    </div>
                    <div className="p-3 bg-success/10 rounded-lg">
                      <Shield className="w-8 h-8 text-success" />
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Active Threats</p>
                      <p className="text-3xl font-bold text-foreground">0</p>
                      <p className="text-sm text-success">All Clear</p>
                    </div>
                    <div className="p-3 bg-primary/10 rounded-lg">
                      <AlertTriangle className="w-8 h-8 text-primary" />
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Last Scan</p>
                      <p className="text-2xl font-bold text-foreground">2h ago</p>
                      <p className="text-sm text-muted-foreground">Automated</p>
                    </div>
                    <div className="p-3 bg-muted rounded-lg">
                      <RefreshCw className="w-8 h-8 text-muted-foreground" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Security Features */}
            <Card>
              <CardHeader>
                <CardTitle>Security Features</CardTitle>
                <CardDescription>
                  Configure and monitor security settings
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {securityFeatures.map((feature, index) => (
                    <div key={index} className="flex items-center justify-between p-4 bg-muted/30 rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-primary/10 rounded-lg">
                          <feature.icon className="w-5 h-5 text-primary" />
                        </div>
                        <div>
                          <p className="font-medium text-foreground">{feature.title}</p>
                          <p className="text-sm text-muted-foreground">{feature.description}</p>
                        </div>
                      </div>
                      <Switch checked={feature.enabled} />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Alerts and Compliance */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Security Alerts */}
              <Card>
                <CardHeader>
                  <CardTitle>Recent Security Alerts</CardTitle>
                  <CardDescription>
                    Latest security events and notifications
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {securityAlerts.map((alert) => (
                      <div key={alert.id} className="flex items-start gap-3 p-3 bg-muted/30 rounded-lg">
                        <div className="mt-1">
                          {alert.type === 'success' && <CheckCircle className="w-5 h-5 text-success" />}
                          {alert.type === 'warning' && <AlertTriangle className="w-5 h-5 text-orange-500" />}
                          {alert.type === 'info' && <Shield className="w-5 h-5 text-primary" />}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between mb-1">
                            <p className="text-sm font-medium text-foreground">{alert.title}</p>
                            <Badge 
                              variant={alert.status === 'completed' ? 'default' : 
                                      alert.status === 'pending' ? 'secondary' : 'outline'}
                              className="text-xs"
                            >
                              {alert.status}
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground">{alert.description}</p>
                          <p className="text-xs text-muted-foreground mt-1">{alert.time}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Compliance Status */}
              <Card>
                <CardHeader>
                  <CardTitle>Compliance Standards</CardTitle>
                  <CardDescription>
                    Regulatory compliance status
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {complianceStandards.map((standard, index) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <span className="font-medium text-foreground">{standard.name}</span>
                            {standard.status === 'compliant' && <CheckCircle className="w-4 h-4 text-success" />}
                            {standard.status === 'in-progress' && <RefreshCw className="w-4 h-4 text-orange-500" />}
                          </div>
                          <p className="text-sm text-muted-foreground">{standard.description}</p>
                        </div>
                        <Badge 
                          variant={standard.status === 'compliant' ? 'default' : 'secondary'}
                          className={standard.status === 'compliant' ? 'bg-success text-success-foreground' : ''}
                        >
                          {standard.status}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Access Logs */}
            <Card>
              <CardHeader>
                <CardTitle>Access Logs</CardTitle>
                <CardDescription>
                  Recent user access and system events
                </CardDescription>
              </CardHeader>
              <CardContent className="p-0">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-muted/50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                          User
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                          Action
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                          IP Address
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                          Location
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                          Time
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                          Status
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                      {accessLogs.map((log, index) => (
                        <tr key={index} className="hover:bg-muted/30 transition-colors">
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm font-medium text-foreground">{log.user}</div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm text-foreground">{log.action}</div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm text-muted-foreground font-mono">{log.ip}</div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm text-muted-foreground">{log.location}</div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm text-muted-foreground">{log.time}</div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <Badge 
                              variant={log.status === 'success' ? 'default' : 
                                      log.status === 'blocked' ? 'destructive' : 'secondary'}
                              className={log.status === 'success' ? 'bg-success text-success-foreground' : ''}
                            >
                              {log.status}
                            </Badge>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </div>
  );
}