import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { 
  Plus, 
  Search, 
  MoreHorizontal, 
  Mail,
  Phone,
  Calendar,
  Shield,
  Users as UsersIcon,
  UserCheck,
  UserX
} from "lucide-react";

const users = [
  {
    id: 1,
    name: "John Doe",
    email: "john.doe@company.com",
    role: "Administrator",
    status: "Active",
    lastLogin: "2 hours ago",
    applications: ["E-commerce", "CRM", "Analytics"],
    phone: "+1 (555) 123-4567",
    joinDate: "Jan 15, 2024"
  },
  {
    id: 2,
    name: "Sarah Johnson",
    email: "sarah.j@company.com", 
    role: "Manager",
    status: "Active",
    lastLogin: "5 minutes ago",
    applications: ["CRM", "HR", "Analytics"],
    phone: "+1 (555) 234-5678",
    joinDate: "Feb 22, 2024"
  },
  {
    id: 3,
    name: "Mike Chen",
    email: "mike.chen@company.com",
    role: "User",
    status: "Active", 
    lastLogin: "1 day ago",
    applications: ["E-commerce", "HR"],
    phone: "+1 (555) 345-6789",
    joinDate: "Mar 10, 2024"
  },
  {
    id: 4,
    name: "Emily Davis",
    email: "emily.d@company.com",
    role: "User",
    status: "Inactive",
    lastLogin: "1 week ago",
    applications: ["HR"],
    phone: "+1 (555) 456-7890", 
    joinDate: "Jan 28, 2024"
  },
  {
    id: 5,
    name: "David Wilson",
    email: "david.w@company.com",
    role: "Manager", 
    status: "Active",
    lastLogin: "30 minutes ago",
    applications: ["E-commerce", "CRM", "Analytics"],
    phone: "+1 (555) 567-8901",
    joinDate: "Feb 5, 2024"
  }
];

const roleStats = [
  { role: "Administrator", count: 1, color: "bg-red-500" },
  { role: "Manager", count: 2, color: "bg-blue-500" },
  { role: "User", count: 2, color: "bg-green-500" }
];

export default function Users() {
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
                <h1 className="text-2xl font-bold text-foreground">Users</h1>
                <p className="text-muted-foreground">
                  Manage user accounts and permissions
                </p>
              </div>
              <Button className="flex items-center gap-2">
                <Plus className="w-4 h-4" />
                Add User
              </Button>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Total Users</p>
                      <p className="text-2xl font-bold text-foreground">{users.length}</p>
                    </div>
                    <div className="p-3 bg-primary/10 rounded-lg">
                      <UsersIcon className="w-6 h-6 text-primary" />
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Active Users</p>
                      <p className="text-2xl font-bold text-success">4</p>
                    </div>
                    <div className="p-3 bg-success/10 rounded-lg">
                      <UserCheck className="w-6 h-6 text-success" />
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Inactive Users</p>
                      <p className="text-2xl font-bold text-muted-foreground">1</p>
                    </div>
                    <div className="p-3 bg-muted rounded-lg">
                      <UserX className="w-6 h-6 text-muted-foreground" />
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Administrators</p>
                      <p className="text-2xl font-bold text-foreground">1</p>
                    </div>
                    <div className="p-3 bg-destructive/10 rounded-lg">
                      <Shield className="w-6 h-6 text-destructive" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Search and Filters */}
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input 
                  placeholder="Search users..." 
                  className="pl-10"
                />
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm">All</Button>
                <Button variant="outline" size="sm">Active</Button>
                <Button variant="outline" size="sm">Inactive</Button>
                <Button variant="outline" size="sm">Administrators</Button>
              </div>
            </div>

            {/* Users Table */}
            <Card>
              <CardHeader>
                <CardTitle>User Management</CardTitle>
                <CardDescription>
                  Manage user accounts, roles, and access permissions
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
                          Role
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                          Status
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                          Last Login
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                          Applications
                        </th>
                        <th className="px-6 py-3 text-right text-xs font-medium text-muted-foreground uppercase tracking-wider">
                          Actions
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                      {users.map((user) => (
                        <tr key={user.id} className="hover:bg-muted/30 transition-colors">
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center">
                              <Avatar className="h-10 w-10 mr-4">
                                <AvatarFallback>
                                  {user.name.split(' ').map(n => n[0]).join('')}
                                </AvatarFallback>
                              </Avatar>
                              <div>
                                <div className="text-sm font-medium text-foreground">{user.name}</div>
                                <div className="text-sm text-muted-foreground flex items-center gap-1">
                                  <Mail className="w-3 h-3" />
                                  {user.email}
                                </div>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <Badge 
                              variant={user.role === 'Administrator' ? 'destructive' : 
                                      user.role === 'Manager' ? 'default' : 'secondary'}
                            >
                              {user.role}
                            </Badge>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <Badge 
                              variant={user.status === 'Active' ? 'default' : 'secondary'}
                              className={user.status === 'Active' ? 'bg-success text-success-foreground' : ''}
                            >
                              {user.status}
                            </Badge>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-muted-foreground">
                            {user.lastLogin}
                          </td>
                          <td className="px-6 py-4">
                            <div className="flex flex-wrap gap-1">
                              {user.applications.slice(0, 2).map((app, index) => (
                                <Badge key={index} variant="outline" className="text-xs">
                                  {app}
                                </Badge>
                              ))}
                              {user.applications.length > 2 && (
                                <Badge variant="outline" className="text-xs">
                                  +{user.applications.length - 2}
                                </Badge>
                              )}
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                            <div className="flex items-center justify-end gap-2">
                              <Button size="sm" variant="ghost">
                                <Mail className="w-4 h-4" />
                              </Button>
                              <Button size="sm" variant="ghost">
                                <MoreHorizontal className="w-4 h-4" />
                              </Button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>

            {/* Role Distribution */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Role Distribution</CardTitle>
                  <CardDescription>
                    Breakdown of users by role
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {roleStats.map((stat, index) => (
                      <div key={index} className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className={`w-3 h-3 rounded-full ${stat.color}`} />
                          <span className="font-medium">{stat.role}</span>
                        </div>
                        <span className="text-muted-foreground">{stat.count} users</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Recent Activity</CardTitle>
                  <CardDescription>
                    Latest user-related events
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 p-2 bg-muted/30 rounded">
                      <div className="w-2 h-2 bg-success rounded-full" />
                      <div className="flex-1">
                        <p className="text-sm font-medium">Sarah Johnson logged in</p>
                        <p className="text-xs text-muted-foreground">5 minutes ago</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 p-2 bg-muted/30 rounded">
                      <div className="w-2 h-2 bg-primary rounded-full" />
                      <div className="flex-1">
                        <p className="text-sm font-medium">David Wilson updated profile</p>
                        <p className="text-xs text-muted-foreground">30 minutes ago</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 p-2 bg-muted/30 rounded">
                      <div className="w-2 h-2 bg-muted-foreground rounded-full" />
                      <div className="flex-1">
                        <p className="text-sm font-medium">Emily Davis marked inactive</p>
                        <p className="text-xs text-muted-foreground">1 week ago</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}