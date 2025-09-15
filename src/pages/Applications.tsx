import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { 
  Server, 
  Plus, 
  Search, 
  Play, 
  Square, 
  Settings, 
  ExternalLink,
  Activity,
  HardDrive,
  Users
} from "lucide-react";

const applications = [
  {
    id: 1,
    name: "E-commerce Portal",
    description: "Main customer-facing application",
    status: "Running",
    version: "v14.2.1",
    lastDeployed: "2 hours ago",
    cpu: "2 vCPU",
    memory: "4GB RAM",
    storage: "50GB SSD",
    users: 245,
    url: "https://ecommerce.example.com",
    environment: "Production"
  },
  {
    id: 2,
    name: "CRM System", 
    description: "Customer relationship management",
    status: "Stopped",
    version: "v14.1.8",
    lastDeployed: "1 day ago",
    cpu: "1 vCPU",
    memory: "2GB RAM", 
    storage: "25GB SSD",
    users: 89,
    url: "https://crm.example.com",
    environment: "Production"
  },
  {
    id: 3,
    name: "HR Management",
    description: "Human resources portal",
    status: "Running",
    version: "v14.2.1", 
    lastDeployed: "3 hours ago",
    cpu: "1 vCPU",
    memory: "2GB RAM",
    storage: "30GB SSD", 
    users: 156,
    url: "https://hr.example.com",
    environment: "Production"
  },
  {
    id: 4,
    name: "Analytics Dashboard",
    description: "Business intelligence and reporting",
    status: "Running",
    version: "v14.0.5",
    lastDeployed: "5 days ago", 
    cpu: "4 vCPU",
    memory: "8GB RAM",
    storage: "100GB SSD",
    users: 67,
    url: "https://analytics.example.com",
    environment: "Production"
  },
  {
    id: 5,
    name: "Test Environment",
    description: "Development and testing instance",
    status: "Running",
    version: "v14.3.0-beta",
    lastDeployed: "1 hour ago",
    cpu: "1 vCPU", 
    memory: "2GB RAM",
    storage: "20GB SSD",
    users: 12,
    url: "https://test.example.com",
    environment: "Development"
  }
];

export default function Applications() {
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
                <h1 className="text-2xl font-bold text-foreground">Applications</h1>
                <p className="text-muted-foreground">
                  Manage your ERPNext instances and environments
                </p>
              </div>
              <Button className="flex items-center gap-2">
                <Plus className="w-4 h-4" />
                Deploy New App
              </Button>
            </div>

            {/* Search and Filters */}
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input 
                  placeholder="Search applications..." 
                  className="pl-10"
                />
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm">All</Button>
                <Button variant="outline" size="sm">Running</Button>
                <Button variant="outline" size="sm">Stopped</Button>
              </div>
            </div>

            {/* Applications Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {applications.map((app) => (
                <Card key={app.id} className="hover:shadow-lg transition-shadow">
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                          <Server className="w-5 h-5 text-primary" />
                        </div>
                        <div>
                          <CardTitle className="text-lg">{app.name}</CardTitle>
                          <CardDescription>{app.description}</CardDescription>
                        </div>
                      </div>
                      <Badge 
                        variant={app.status === 'Running' ? 'default' : 'secondary'}
                        className={app.status === 'Running' ? 'bg-success text-success-foreground' : ''}
                      >
                        {app.status}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {/* Version and Environment */}
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Version: {app.version}</span>
                      <Badge variant="outline" className="text-xs">
                        {app.environment}
                      </Badge>
                    </div>

                    {/* Resource Usage */}
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div className="flex items-center gap-2">
                        <Activity className="w-4 h-4 text-primary" />
                        <span>{app.cpu}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <HardDrive className="w-4 h-4 text-primary" />
                        <span>{app.memory}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Users className="w-4 h-4 text-primary" />
                        <span>{app.users} users</span>
                      </div>
                      <div className="text-muted-foreground">
                        {app.storage}
                      </div>
                    </div>

                    {/* URL */}
                    <div className="text-sm text-muted-foreground truncate">
                      {app.url}
                    </div>

                    {/* Last Deployed */}
                    <div className="text-xs text-muted-foreground">
                      Last deployed: {app.lastDeployed}
                    </div>

                    {/* Actions */}
                    <div className="flex items-center justify-between pt-2">
                      <div className="flex gap-2">
                        <Button size="sm" variant="ghost">
                          {app.status === 'Running' ? (
                            <Square className="w-4 h-4" />
                          ) : (
                            <Play className="w-4 h-4" />
                          )}
                        </Button>
                        <Button size="sm" variant="ghost">
                          <ExternalLink className="w-4 h-4" />
                        </Button>
                      </div>
                      <Button size="sm" variant="ghost">
                        <Settings className="w-4 h-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-8">
              <Card className="text-center">
                <CardContent className="pt-6">
                  <div className="text-2xl font-bold text-foreground">5</div>
                  <div className="text-sm text-muted-foreground">Total Apps</div>
                </CardContent>
              </Card>
              <Card className="text-center">
                <CardContent className="pt-6">
                  <div className="text-2xl font-bold text-success">4</div>
                  <div className="text-sm text-muted-foreground">Running</div>
                </CardContent>
              </Card>
              <Card className="text-center">
                <CardContent className="pt-6">
                  <div className="text-2xl font-bold text-muted-foreground">1</div>
                  <div className="text-sm text-muted-foreground">Stopped</div>
                </CardContent>
              </Card>
              <Card className="text-center">
                <CardContent className="pt-6">
                  <div className="text-2xl font-bold text-foreground">569</div>
                  <div className="text-sm text-muted-foreground">Total Users</div>
                </CardContent>
              </Card>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}