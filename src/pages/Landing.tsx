import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Check, Star, Users, Shield, Zap, ArrowRight, Server, Cloud, Lock, Headphones, Monitor, Database } from "lucide-react";
import { Link } from "react-router-dom";
import MobileNav from "@/components/MobileNav";
import NavigationDropdown from "@/components/NavigationDropdown";
import ContactModal from "@/components/ContactModal";
import ServiceModal from "@/components/ServiceModal";

const services = [
  {
    icon: Cloud,
    title: "Cloud Solutions",
    description: "Seamless migration and management of your cloud infrastructure with 99.9% uptime guarantee",
    features: [
      "AWS, Azure, Google Cloud expertise",
      "Migration planning and execution",
      "24/7 cloud monitoring",
      "Cost optimization strategies",
      "Disaster recovery planning"
    ],
    benefits: [
      "Reduce IT costs by up to 40%",
      "Improve scalability and flexibility",
      "Enhanced security and compliance",
      "99.9% uptime SLA guarantee"
    ],
    timeline: "2-6 weeks",
    pricing: "Starting from $500/month"
  },
  {
    icon: Shield,
    title: "Cybersecurity Services",
    description: "Comprehensive security solutions including threat detection, compliance, and data protection",
    features: [
      "24/7 threat monitoring",
      "Vulnerability assessments",
      "Security awareness training",
      "Compliance management",
      "Incident response planning"
    ],
    benefits: [
      "Prevent costly data breaches",
      "Meet compliance requirements",
      "Protect business reputation",
      "Reduce security risks by 95%"
    ],
    timeline: "1-3 weeks",
    pricing: "Starting from $300/month"
  },
  {
    icon: Headphones,
    title: "24/7 IT Support",
    description: "Round-the-clock technical support and monitoring to keep your business running smoothly",
    features: [
      "Remote and on-site support",
      "Proactive system monitoring",
      "Help desk services",
      "System maintenance",
      "Software updates"
    ],
    benefits: [
      "Minimize downtime",
      "Increase productivity",
      "Predictable IT costs",
      "Focus on core business"
    ],
    timeline: "Same day setup",
    pricing: "Starting from $200/month"
  },
  {
    icon: Server,
    title: "ERPNext SaaS",
    description: "Complete business management platform with accounting, inventory, CRM, and more",
    features: [
      "Financial management",
      "Inventory tracking",
      "CRM and sales",
      "HR management",
      "Project management"
    ],
    benefits: [
      "Streamline business processes",
      "Real-time business insights",
      "Improve operational efficiency",
      "Scale with your business"
    ],
    timeline: "2-4 weeks",
    pricing: "Starting from $50/user/month"
  },
  {
    icon: Monitor,
    title: "Network Management",
    description: "Proactive network monitoring, optimization, and maintenance for peak performance",
    features: [
      "Network design and setup",
      "Performance monitoring",
      "Security configuration",
      "Bandwidth optimization",
      "Network troubleshooting"
    ],
    benefits: [
      "Improved network performance",
      "Enhanced security",
      "Reduced network downtime",
      "Better user experience"
    ],
    timeline: "1-2 weeks",
    pricing: "Starting from $400/month"
  },
  {
    icon: Database,
    title: "Data Backup & Recovery",
    description: "Automated backups and disaster recovery solutions to protect your critical business data",
    features: [
      "Automated daily backups",
      "Cloud and local storage",
      "Disaster recovery planning",
      "Data restoration services",
      "Compliance reporting"
    ],
    benefits: [
      "Protect against data loss",
      "Quick recovery times",
      "Peace of mind",
      "Meet compliance requirements"
    ],
    timeline: "1 week",
    pricing: "Starting from $150/month"
  }
];

const testimonials = [
  {
    name: "Sarah Johnson",
    company: "Pacific Enterprises",
    content: "TechFlow IT transformed our entire infrastructure. Their cloud migration was seamless and their support is unmatched.",
    rating: 5
  },
  {
    name: "Mike Chen", 
    company: "Retail Solutions Ltd",
    content: "From cybersecurity to ERPNext implementation, they've been our trusted IT partner for 3 years. Highly recommended!",
    rating: 5
  },
  {
    name: "Jennifer Williams",
    company: "Manufacturing Plus",
    content: "Their 24/7 support saved us during a critical system outage. Response time was under 15 minutes!",
    rating: 5
  }
];

export default function Landing() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="border-b border-border bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/60 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <Link to="/" className="flex items-center gap-2">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <Server className="w-4 h-4 text-primary-foreground" />
                </div>
                <span className="text-xl font-bold text-foreground">TechFlow IT</span>
              </Link>
            </div>
            
            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              <NavigationDropdown />
              <Link to="/login">
                <Button variant="outline">Sign In</Button>
              </Link>
              <ContactModal
                trigger={<Button>Get Started</Button>}
              />
            </div>

            {/* Mobile Navigation */}
            <MobileNav />
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <Badge className="mb-6">Trusted by 500+ Pacific businesses</Badge>
          <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6">
            Your Complete IT Partner
            <span className="text-primary block">From Cloud to Cybersecurity</span>
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
            Comprehensive IT solutions for modern businesses. From cloud migration and cybersecurity 
            to 24/7 support and ERPNext implementation - we've got you covered.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <ContactModal
              trigger={
                <Button size="lg" className="w-full sm:w-auto">
                  Get Started Today <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              }
            />
            <ContactModal
              trigger={
                <Button variant="outline" size="lg" className="w-full sm:w-auto">
                  Talk to Expert
                </Button>
              }
            />
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Complete IT Solutions for Your Business
            </h2>
            <p className="text-xl text-muted-foreground">
              From strategy to implementation, we handle all your technology needs
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <ServiceModal
                key={index}
                service={service}
                trigger={
                  <Card className="hover:shadow-lg transition-shadow group cursor-pointer h-full">
                    <CardHeader>
                      <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                        <service.icon className="w-6 h-6 text-primary" />
                      </div>
                      <CardTitle className="text-xl">{service.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <CardDescription className="text-base">{service.description}</CardDescription>
                    </CardContent>
                  </Card>
                }
              />
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Trusted by Pacific Businesses
            </h2>
            <p className="text-xl text-muted-foreground">
              See what our clients say about our IT solutions
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index}>
                <CardHeader>
                  <div className="flex items-center gap-1 mb-2">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                    ))}
                  </div>
                  <CardDescription className="text-base italic">
                    "{testimonial.content}"
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div>
                    <p className="font-medium text-foreground">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.company}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Transform Your IT Infrastructure?
          </h2>
          <p className="text-xl opacity-90 mb-8">
            Join hundreds of Pacific businesses who trust us with their technology needs
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <ContactModal
              trigger={
                <Button size="lg" variant="secondary">
                  Start Free Consultation
                </Button>
              }
            />
            <ContactModal
              trigger={
                <Button size="lg" variant="outline" className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary">
                  Talk to Expert
                </Button>
              }
            />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-card py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <Server className="w-4 h-4 text-primary-foreground" />
                </div>
                <span className="text-lg font-bold">TechFlow IT</span>
              </div>
              <p className="text-muted-foreground">
                Your trusted IT partner for comprehensive technology solutions across the Pacific.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Services</h3>
              <div className="space-y-2">
                <Link to="/services/cloud" className="block text-muted-foreground hover:text-foreground">Cloud Solutions</Link>
                <Link to="/services/cybersecurity" className="block text-muted-foreground hover:text-foreground">Cybersecurity</Link>
                <Link to="/services/support" className="block text-muted-foreground hover:text-foreground">24/7 IT Support</Link>
                <Link to="/services/erpnext" className="block text-muted-foreground hover:text-foreground">ERPNext SaaS</Link>
              </div>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Support</h3>
              <div className="space-y-2">
                <Link to="/contact" className="block text-muted-foreground hover:text-foreground">Contact Us</Link>
                <Link to="/support" className="block text-muted-foreground hover:text-foreground">Help Center</Link>
                <Link to="/support/documentation" className="block text-muted-foreground hover:text-foreground">Documentation</Link>
                <Link to="/support/status" className="block text-muted-foreground hover:text-foreground">System Status</Link>
              </div>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Company</h3>
              <div className="space-y-2">
                <Link to="/about" className="block text-muted-foreground hover:text-foreground">About Us</Link>
                <Link to="/careers" className="block text-muted-foreground hover:text-foreground">Careers</Link>
                <Link to="/news" className="block text-muted-foreground hover:text-foreground">News</Link>
                <Link to="/contact" className="block text-muted-foreground hover:text-foreground">Contact</Link>
              </div>
            </div>
          </div>
          <div className="border-t border-border mt-8 pt-8 text-center">
            <p className="text-muted-foreground">
              © 2025 TechFlow IT. All rights reserved. • Serving businesses across the Pacific region.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}