import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { ArrowLeft, FileText, Scale, Shield } from "lucide-react";
import { Link } from "react-router-dom";

export default function TermsOfService() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/95 backdrop-blur">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link to="/" className="flex items-center gap-2 text-muted-foreground hover:text-foreground">
              <ArrowLeft className="w-4 h-4" />
              Back to Home
            </Link>
            <div className="flex items-center gap-2">
              <Scale className="w-5 h-5 text-primary" />
              <span className="font-semibold">Terms of Service</span>
            </div>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-8">
          {/* Introduction */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="w-5 h-5" />
                Terms of Service
              </CardTitle>
              <p className="text-muted-foreground">
                Last updated: December 2024
              </p>
            </CardHeader>
            <CardContent className="space-y-4">
              <p>
                Welcome to TechFlow IT. These Terms of Service ("Terms") govern your use of our IT managed services, 
                cloud solutions, and software platform provided by TechFlow IT ("we," "our," or "us").
              </p>
              <p>
                By accessing or using our services, you agree to be bound by these Terms. If you disagree with any 
                part of these terms, please do not use our services.
              </p>
            </CardContent>
          </Card>

          {/* Service Agreement */}
          <Card>
            <CardHeader>
              <CardTitle>1. Service Agreement</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <h4 className="font-semibold">1.1 Services Provided</h4>
              <p>
                TechFlow IT provides comprehensive IT managed services including but not limited to:
              </p>
              <ul className="list-disc pl-6 space-y-1">
                <li>Cloud infrastructure management and migration</li>
                <li>Cybersecurity services and threat protection</li>
                <li>24/7 IT support and monitoring</li>
                <li>ERPNext SaaS platform and implementation</li>
                <li>Network management and optimization</li>
                <li>Data backup and recovery services</li>
              </ul>
              
              <h4 className="font-semibold">1.2 Service Level Agreement</h4>
              <p>
                We commit to maintaining 99.9% uptime for our cloud services and provide 24/7 technical support 
                for critical issues. Response times vary based on your service tier.
              </p>
            </CardContent>
          </Card>

          {/* User Responsibilities */}
          <Card>
            <CardHeader>
              <CardTitle>2. User Responsibilities</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <h4 className="font-semibold">2.1 Account Security</h4>
              <p>
                You are responsible for maintaining the confidentiality of your account credentials and for all 
                activities that occur under your account.
              </p>
              
              <h4 className="font-semibold">2.2 Acceptable Use</h4>
              <p>You agree not to:</p>
              <ul className="list-disc pl-6 space-y-1">
                <li>Use our services for any unlawful purposes</li>
                <li>Attempt to gain unauthorized access to our systems</li>
                <li>Interfere with or disrupt our services</li>
                <li>Share account access with unauthorized parties</li>
              </ul>
            </CardContent>
          </Card>

          {/* Billing and Payment */}
          <Card>
            <CardHeader>
              <CardTitle>3. Billing and Payment</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <h4 className="font-semibold">3.1 Payment Terms</h4>
              <p>
                Services are billed monthly in advance. Payment is due within 30 days of invoice date. 
                Late payments may result in service suspension.
              </p>
              
              <h4 className="font-semibold">3.2 Refund Policy</h4>
              <p>
                Refunds are provided on a case-by-case basis. Setup fees and custom development work are 
                non-refundable.
              </p>
            </CardContent>
          </Card>

          {/* Data Protection */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="w-5 h-5" />
                4. Data Protection and Privacy
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p>
                We take data protection seriously and comply with applicable privacy laws. Your data is encrypted 
                in transit and at rest. We will never sell your data to third parties.
              </p>
              
              <p>
                For detailed information about how we collect, use, and protect your data, please review our 
                <Link to="/privacy" className="text-primary hover:underline"> Privacy Policy</Link>.
              </p>
            </CardContent>
          </Card>

          {/* Limitation of Liability */}
          <Card>
            <CardHeader>
              <CardTitle>5. Limitation of Liability</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p>
                To the maximum extent permitted by law, TechFlow IT shall not be liable for any indirect, 
                incidental, special, consequential, or punitive damages, including without limitation, loss of 
                profits, data, use, goodwill, or other intangible losses.
              </p>
            </CardContent>
          </Card>

          {/* Termination */}
          <Card>
            <CardHeader>
              <CardTitle>6. Termination</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p>
                Either party may terminate this agreement with 30 days written notice. Upon termination, 
                you will have 30 days to export your data before it is permanently deleted.
              </p>
            </CardContent>
          </Card>

          {/* Contact Information */}
          <Card>
            <CardHeader>
              <CardTitle>7. Contact Information</CardTitle>
            </CardHeader>
            <CardContent>
              <p>
                If you have questions about these Terms, please contact us at:
              </p>
              <div className="mt-4 space-y-2">
                <p>Email: legal@techflowit.com</p>
                <p>Phone: +679 XXX-XXXX</p>
                <p>Address: Suva, Fiji</p>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex gap-4 pt-4">
            <Link to="/privacy">
              <Button variant="outline">View Privacy Policy</Button>
            </Link>
            <Link to="/contact">
              <Button>Contact Us</Button>
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}