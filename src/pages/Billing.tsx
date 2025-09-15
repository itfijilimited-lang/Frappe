import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  CreditCard, 
  Download, 
  DollarSign,
  TrendingUp,
  Calendar,
  Receipt,
  AlertCircle,
  CheckCircle
} from "lucide-react";

const currentPlan = {
  name: "Professional",
  price: "$149",
  period: "per month",
  status: "Active",
  nextBilling: "April 15, 2024",
  users: "25 users",
  storage: "100GB storage",
  support: "Priority support"
};

const billingHistory = [
  {
    id: "INV-2024-003",
    date: "March 15, 2024",
    description: "Professional Plan - Monthly",
    amount: "$149.00",
    status: "Paid",
    downloadUrl: "#"
  },
  {
    id: "INV-2024-002", 
    date: "February 15, 2024",
    description: "Professional Plan - Monthly",
    amount: "$149.00",
    status: "Paid",
    downloadUrl: "#"
  },
  {
    id: "INV-2024-001",
    date: "January 15, 2024", 
    description: "Professional Plan - Monthly",
    amount: "$149.00",
    status: "Paid",
    downloadUrl: "#"
  },
  {
    id: "INV-2023-012",
    date: "December 15, 2023",
    description: "Starter Plan - Monthly", 
    amount: "$49.00",
    status: "Paid",
    downloadUrl: "#"
  }
];

const usageMetrics = [
  {
    title: "Users",
    current: 18,
    limit: 25,
    usage: 72,
    icon: CreditCard
  },
  {
    title: "Storage",
    current: "67GB",
    limit: "100GB", 
    usage: 67,
    icon: DollarSign
  },
  {
    title: "API Calls",
    current: "8.2K",
    limit: "10K",
    usage: 82,
    icon: TrendingUp
  }
];

const paymentMethods = [
  {
    id: 1,
    type: "Visa",
    last4: "4242",
    expiryMonth: "12",
    expiryYear: "2027",
    isDefault: true
  },
  {
    id: 2,
    type: "Mastercard", 
    last4: "5555",
    expiryMonth: "09",
    expiryYear: "2026",
    isDefault: false
  }
];

export default function Billing() {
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
                <h1 className="text-2xl font-bold text-foreground">Billing</h1>
                <p className="text-muted-foreground">
                  Manage your subscription and billing information
                </p>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm">
                  <Download className="w-4 h-4 mr-2" />
                  Download Invoice
                </Button>
                <Button size="sm">
                  <CreditCard className="w-4 h-4 mr-2" />
                  Update Payment
                </Button>
              </div>
            </div>

            {/* Current Plan */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-2xl">Current Plan</CardTitle>
                    <CardDescription>Your subscription details</CardDescription>
                  </div>
                  <Badge className="bg-success text-success-foreground">
                    {currentPlan.status}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  <div>
                    <h3 className="text-3xl font-bold text-foreground">{currentPlan.name}</h3>
                    <p className="text-muted-foreground">
                      {currentPlan.price} <span className="text-sm">{currentPlan.period}</span>
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Next billing date</p>
                    <p className="font-medium text-foreground">{currentPlan.nextBilling}</p>
                    <p className="text-sm text-muted-foreground">Auto-renewal enabled</p>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-success" />
                      <span className="text-sm">{currentPlan.users}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-success" />
                      <span className="text-sm">{currentPlan.storage}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-success" />
                      <span className="text-sm">{currentPlan.support}</span>
                    </div>
                  </div>
                </div>
                <div className="flex gap-2 mt-6">
                  <Button variant="outline">Change Plan</Button>
                  <Button variant="outline">Cancel Subscription</Button>
                </div>
              </CardContent>
            </Card>

            {/* Usage Overview */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {usageMetrics.map((metric, index) => (
                <Card key={index}>
                  <CardHeader className="pb-2">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-sm font-medium">{metric.title}</CardTitle>
                      <metric.icon className="w-4 h-4 text-muted-foreground" />
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-2xl font-bold">{metric.current}</span>
                        <span className="text-sm text-muted-foreground">of {metric.limit}</span>
                      </div>
                      <div className="w-full bg-muted rounded-full h-2">
                        <div 
                          className={`h-2 rounded-full transition-all duration-300 ${
                            metric.usage > 80 ? 'bg-orange-500' : 'bg-primary'
                          }`}
                          style={{ width: `${metric.usage}%` }}
                        />
                      </div>
                      <p className="text-xs text-muted-foreground">
                        {metric.usage}% used
                      </p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Payment Methods & Billing History */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Payment Methods */}
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle>Payment Methods</CardTitle>
                    <Button size="sm" variant="outline">Add Method</Button>
                  </div>
                  <CardDescription>Manage your payment methods</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {paymentMethods.map((method) => (
                      <div key={method.id} className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                        <div className="flex items-center gap-3">
                          <div className="p-2 bg-primary/10 rounded">
                            <CreditCard className="w-4 h-4 text-primary" />
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="font-medium">{method.type}</span>
                              {method.isDefault && (
                                <Badge variant="outline" className="text-xs">Default</Badge>
                              )}
                            </div>
                            <p className="text-sm text-muted-foreground">
                              **** **** **** {method.last4} • {method.expiryMonth}/{method.expiryYear}
                            </p>
                          </div>
                        </div>
                        <Button size="sm" variant="ghost">Edit</Button>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Billing Address */}
              <Card>
                <CardHeader>
                  <CardTitle>Billing Address</CardTitle>
                  <CardDescription>Your billing information</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3 text-sm">
                    <div>
                      <p className="font-medium">TechCorp Inc.</p>
                      <p className="text-muted-foreground">123 Business Street</p>
                      <p className="text-muted-foreground">New York, NY 10001</p>
                      <p className="text-muted-foreground">United States</p>
                    </div>
                    <div>
                      <p className="font-medium">Tax ID</p>
                      <p className="text-muted-foreground">12-3456789</p>
                    </div>
                  </div>
                  <Button size="sm" variant="outline" className="mt-4">
                    Update Address
                  </Button>
                </CardContent>
              </Card>
            </div>

            {/* Billing History */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Billing History</CardTitle>
                    <CardDescription>Your past invoices and payments</CardDescription>
                  </div>
                  <Button variant="outline" size="sm">
                    <Download className="w-4 h-4 mr-2" />
                    Export All
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="p-0">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-muted/50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                          Invoice
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                          Date
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                          Description
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                          Amount
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                          Status
                        </th>
                        <th className="px-6 py-3 text-right text-xs font-medium text-muted-foreground uppercase tracking-wider">
                          Actions
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                      {billingHistory.map((invoice) => (
                        <tr key={invoice.id} className="hover:bg-muted/30 transition-colors">
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm font-medium text-foreground">{invoice.id}</div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm text-muted-foreground">{invoice.date}</div>
                          </td>
                          <td className="px-6 py-4">
                            <div className="text-sm text-foreground">{invoice.description}</div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm font-medium text-foreground">{invoice.amount}</div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <Badge 
                              variant="default"
                              className="bg-success text-success-foreground"
                            >
                              {invoice.status}
                            </Badge>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-right">
                            <Button size="sm" variant="ghost">
                              <Download className="w-4 h-4" />
                            </Button>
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