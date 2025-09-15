import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { 
  Mail, 
  Phone, 
  MapPin, 
  Clock,
  MessageSquare,
  Headphones,
  Calendar,
  Zap
} from "lucide-react";
import { Link } from "react-router-dom";

const contactMethods = [
  {
    icon: Mail,
    title: "Email Support",
    description: "Get help via email within 24 hours",
    contact: "support@erpnext-saas.com",
    available: "24/7"
  },
  {
    icon: Phone,
    title: "Phone Support",
    description: "Talk to our experts directly",
    contact: "+1 (555) 123-4567",
    available: "Mon-Fri, 9AM-6PM EST"
  },
  {
    icon: MessageSquare,
    title: "Live Chat",
    description: "Instant help when you need it",
    contact: "Available in dashboard",
    available: "Mon-Fri, 9AM-6PM EST"
  }
];

const officeLocations = [
  {
    city: "New York",
    address: "123 Business Ave, Suite 100, New York, NY 10001",
    phone: "+1 (555) 123-4567",
    email: "ny@erpnext-saas.com"
  },
  {
    city: "London",
    address: "456 Tech Street, London EC1A 1BB, United Kingdom", 
    phone: "+44 20 7123 4567",
    email: "london@erpnext-saas.com"
  },
  {
    city: "Singapore",
    address: "789 Innovation Blvd, Singapore 018956",
    phone: "+65 6123 4567", 
    email: "sg@erpnext-saas.com"
  }
];

export default function Contact() {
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
              <Link to="/features" className="text-muted-foreground hover:text-foreground transition-colors">Features</Link>
              <Link to="/pricing" className="text-muted-foreground hover:text-foreground transition-colors">Pricing</Link>
              <Link to="/contact" className="text-foreground font-medium">Contact</Link>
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
            <Badge className="mb-6">Get in Touch</Badge>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              We're Here to Help
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Have questions about our ERPNext SaaS platform? Our expert team is ready to assist you.
            </p>
          </div>

          {/* Contact Methods */}
          <section className="mb-20">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {contactMethods.map((method, index) => (
                <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-4 mx-auto">
                      <method.icon className="w-8 h-8 text-primary" />
                    </div>
                    <CardTitle className="text-xl">{method.title}</CardTitle>
                    <CardDescription>{method.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="font-medium text-foreground mb-2">{method.contact}</p>
                    <div className="flex items-center justify-center gap-1 text-sm text-muted-foreground">
                      <Clock className="w-4 h-4" />
                      <span>{method.available}</span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl">Send us a Message</CardTitle>
                <CardDescription>
                  Fill out the form below and we'll get back to you within 24 hours.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="firstName">First Name</Label>
                    <Input id="firstName" placeholder="John" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lastName">Last Name</Label>
                    <Input id="lastName" placeholder="Doe" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" placeholder="john@company.com" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="company">Company</Label>
                  <Input id="company" placeholder="Your Company" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="subject">Subject</Label>
                  <Input id="subject" placeholder="How can we help?" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="message">Message</Label>
                  <Textarea 
                    id="message" 
                    placeholder="Tell us about your requirements..."
                    rows={5}
                  />
                </div>
                <Button className="w-full" size="lg">
                  Send Message
                </Button>
              </CardContent>
            </Card>

            {/* Office Locations */}
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-8">Our Offices</h2>
              <div className="space-y-6">
                {officeLocations.map((office, index) => (
                  <Card key={index}>
                    <CardHeader>
                      <CardTitle className="text-xl flex items-center gap-2">
                        <MapPin className="w-5 h-5 text-primary" />
                        {office.city}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <p className="text-muted-foreground">{office.address}</p>
                      <div className="flex items-center gap-2">
                        <Phone className="w-4 h-4 text-primary" />
                        <span>{office.phone}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Mail className="w-4 h-4 text-primary" />
                        <span>{office.email}</span>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Quick Actions */}
              <Card className="mt-8">
                <CardHeader>
                  <CardTitle className="text-xl flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-primary" />
                    Schedule a Demo
                  </CardTitle>
                  <CardDescription>
                    See our ERPNext SaaS platform in action with a personalized demo
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Link to="/dashboard">
                    <Button className="w-full" variant="outline" size="lg">
                      Book a Demo Call
                    </Button>
                  </Link>
                </CardContent>
              </Card>

              <Card className="mt-4">
                <CardHeader>
                  <CardTitle className="text-xl flex items-center gap-2">
                    <Headphones className="w-5 h-5 text-primary" />
                    Need Immediate Help?
                  </CardTitle>
                  <CardDescription>
                    Access our knowledge base and documentation
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button className="w-full" variant="outline" size="lg">
                    Visit Help Center
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* FAQ Section */}
          <section className="mt-20">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-foreground mb-4">
                Common Questions
              </h2>
              <p className="text-xl text-muted-foreground">
                Quick answers to frequently asked questions
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">How quickly can I get started?</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>
                    You can start using our ERPNext SaaS platform within minutes of signing up. Our onboarding process is streamlined and user-friendly.
                  </CardDescription>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Do you provide training?</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>
                    Yes, we offer comprehensive training programs, documentation, and video tutorials to help your team get up to speed quickly.
                  </CardDescription>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Can you help with data migration?</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>
                    Absolutely! Our expert team can help migrate your existing data from other ERP systems or spreadsheets to our platform.
                  </CardDescription>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">What about customizations?</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>
                    We offer custom development services to tailor the platform to your specific business needs and processes.
                  </CardDescription>
                </CardContent>
              </Card>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}