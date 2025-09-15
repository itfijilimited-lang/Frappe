import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Users, 
  ShoppingCart, 
  BarChart3, 
  DollarSign, 
  Truck, 
  FileText,
  Calendar,
  Settings,
  Smartphone,
  Shield,
  Zap,
  Globe
} from "lucide-react";
import { Link } from "react-router-dom";

const coreModules = [
  {
    icon: DollarSign,
    title: "Accounting & Finance",
    description: "Complete financial management with accounts receivable, payable, and comprehensive reporting"
  },
  {
    icon: Users,
    title: "Human Resources",
    description: "Employee management, payroll, attendance tracking, and performance evaluation"
  },
  {
    icon: ShoppingCart,
    title: "Sales & CRM",
    description: "Lead management, opportunity tracking, quotations, and customer relationship management"
  },
  {
    icon: Truck,
    title: "Supply Chain",
    description: "Inventory management, procurement, stock optimization, and supplier management"
  },
  {
    icon: BarChart3,
    title: "Manufacturing",
    description: "Production planning, work orders, quality control, and bill of materials"
  },
  {
    icon: FileText,
    title: "Project Management",
    description: "Task tracking, time sheets, project costing, and resource allocation"
  }
];

const keyFeatures = [
  {
    icon: Smartphone,
    title: "Mobile First",
    description: "Native mobile apps for iOS and Android with offline capabilities"
  },
  {
    icon: Shield,
    title: "Enterprise Security",
    description: "Role-based permissions, 2FA, encryption, and compliance ready"
  },
  {
    icon: Zap,
    title: "Real-time Analytics",
    description: "Live dashboards, custom reports, and business intelligence"
  },
  {
    icon: Globe,
    title: "Multi-company",
    description: "Manage multiple companies and currencies in one system"
  },
  {
    icon: Settings,
    title: "Customizable",
    description: "Custom fields, workflows, and forms to match your business"
  },
  {
    icon: Calendar,
    title: "Automation",
    description: "Workflow automation, email notifications, and scheduled tasks"
  }
];

export default function Features() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="border-b border-border bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <Link to="/" className="flex items-center">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <Zap className="w-4 h-4 text-primary-foreground" />
                </div>
                <span className="text-xl font-bold text-foreground">ERPNext SaaS</span>
              </div>
            </Link>
            <div className="hidden md:flex items-center space-x-8">
              <Link to="/features" className="text-foreground font-medium">Features</Link>
              <Link to="/pricing" className="text-muted-foreground hover:text-foreground transition-colors">Pricing</Link>
              <Link to="/contact" className="text-muted-foreground hover:text-foreground transition-colors">Contact</Link>
              <Link to="/dashboard">
                <Button>Dashboard</Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <div className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <Badge className="mb-6">Complete ERP Solution</Badge>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Everything Your Business Needs
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Our ERPNext SaaS platform includes all the modules and features you need to run your business efficiently.
            </p>
          </div>

          {/* Core Modules */}
          <section className="mb-20">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                Core Business Modules
              </h2>
              <p className="text-xl text-muted-foreground">
                Integrated modules that work seamlessly together
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {coreModules.map((module, index) => (
                <Card key={index} className="hover:shadow-lg transition-all duration-300 hover:scale-105">
                  <CardHeader>
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                      <module.icon className="w-6 h-6 text-primary" />
                    </div>
                    <CardTitle className="text-xl">{module.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-base">{module.description}</CardDescription>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>

          {/* Key Features */}
          <section className="mb-20 bg-muted/30 rounded-2xl p-8 md:p-12">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                Advanced Features
              </h2>
              <p className="text-xl text-muted-foreground">
                Modern capabilities for today's businesses
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {keyFeatures.map((feature, index) => (
                <div key={index} className="text-center">
                  <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center mb-4 mx-auto">
                    <feature.icon className="w-8 h-8 text-primary-foreground" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Integration Section */}
          <section className="mb-20">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                Seamless Integrations
              </h2>
              <p className="text-xl text-muted-foreground mb-8">
                Connect with your favorite tools and services
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <Card>
                <CardHeader>
                  <CardTitle className="text-2xl">Payment Gateways</CardTitle>
                  <CardDescription>
                    Stripe, PayPal, Razorpay, and more for seamless payments
                  </CardDescription>
                </CardHeader>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="text-2xl">Email & Communication</CardTitle>
                  <CardDescription>
                    Gmail, Outlook, Slack, and WhatsApp integration
                  </CardDescription>
                </CardHeader>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="text-2xl">E-commerce Platforms</CardTitle>
                  <CardDescription>
                    Shopify, WooCommerce, and Magento synchronization
                  </CardDescription>
                </CardHeader>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="text-2xl">Cloud Storage</CardTitle>
                  <CardDescription>
                    Google Drive, Dropbox, and AWS S3 integration
                  </CardDescription>
                </CardHeader>
              </Card>
            </div>
          </section>

          {/* CTA Section */}
          <section className="text-center bg-primary rounded-2xl p-8 md:p-12 text-primary-foreground">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to See It in Action?
            </h2>
            <p className="text-xl opacity-90 mb-8 max-w-2xl mx-auto">
              Experience the power of our ERPNext SaaS platform with a free 30-day trial
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/dashboard">
                <Button size="lg" variant="secondary">
                  Start Free Trial
                </Button>
              </Link>
              <Link to="/contact">
                <Button size="lg" variant="outline" className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary">
                  Schedule Demo
                </Button>
              </Link>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}