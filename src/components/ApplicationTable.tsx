import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MoreHorizontal, ExternalLink, Play, Square } from "lucide-react";

const applications = [
  {
    name: "E-commerce Portal",
    status: "Running",
    version: "v14.2.1",
    lastDeployed: "2 hours ago",
    resources: "2 vCPU, 4GB RAM",
    url: "https://ecommerce.example.com"
  },
  {
    name: "CRM System", 
    status: "Stopped",
    version: "v14.1.8",
    lastDeployed: "1 day ago",
    resources: "1 vCPU, 2GB RAM",
    url: "https://crm.example.com"
  },
  {
    name: "HR Management",
    status: "Running",
    version: "v14.2.1", 
    lastDeployed: "3 hours ago",
    resources: "1 vCPU, 2GB RAM",
    url: "https://hr.example.com"
  },
  {
    name: "Analytics Dashboard",
    status: "Running",
    version: "v14.0.5",
    lastDeployed: "5 days ago", 
    resources: "4 vCPU, 8GB RAM",
    url: "https://analytics.example.com"
  }
];

export default function ApplicationTable() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Applications</CardTitle>
        <Button>New Application</Button>
      </CardHeader>
      <CardContent className="p-0">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-muted/50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Name
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Version
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Last Deployed
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Resources
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {applications.map((app, index) => (
                <tr key={index} className="hover:bg-muted/30 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div>
                        <div className="text-sm font-medium text-foreground">{app.name}</div>
                        <div className="text-sm text-muted-foreground">{app.url}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <Badge 
                      variant={app.status === 'Running' ? 'default' : 'secondary'}
                      className={app.status === 'Running' ? 'bg-success text-success-foreground' : ''}
                    >
                      {app.status}
                    </Badge>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-foreground">
                    {app.version}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-muted-foreground">
                    {app.lastDeployed}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-muted-foreground">
                    {app.resources}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <div className="flex items-center justify-end gap-2">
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
  );
}