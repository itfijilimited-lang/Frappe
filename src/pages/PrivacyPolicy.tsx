import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, Shield, Eye, Lock, Database } from "lucide-react";
import { Link } from "react-router-dom";

export default function PrivacyPolicy() {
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
              <Shield className="w-5 h-5 text-primary" />
              <span className="font-semibold">Privacy Policy</span>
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
                <Shield className="w-5 h-5" />
                Privacy Policy
              </CardTitle>
              <p className="text-muted-foreground">
                Last updated: December 2024
              </p>
            </CardHeader>
            <CardContent className="space-y-4">
              <p>
                At TechFlow IT, we are committed to protecting your privacy and personal information. 
                This Privacy Policy explains how we collect, use, disclose, and safeguard your information.
              </p>
              <p>
                This policy applies to all users of our IT managed services, cloud solutions, and software platforms.
              </p>
            </CardContent>
          </Card>

          {/* Information We Collect */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Database className="w-5 h-5" />
                1. Information We Collect
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <h4 className="font-semibold">1.1 Personal Information</h4>
              <p>We collect personal information that you provide directly to us, including:</p>
              <ul className="list-disc pl-6 space-y-1">
                <li>Name, email address, and contact information</li>
                <li>Company information and job title</li>
                <li>Account credentials and authentication data</li>
                <li>Payment and billing information</li>
                <li>Support tickets and communication history</li>
              </ul>
              
              <h4 className="font-semibold">1.2 Technical Information</h4>
              <p>We automatically collect technical information including:</p>
              <ul className="list-disc pl-6 space-y-1">
                <li>System logs and performance metrics</li>
                <li>IP addresses and device information</li>
                <li>Usage patterns and feature utilization</li>
                <li>Network diagnostics and error reports</li>
              </ul>
            </CardContent>
          </Card>

          {/* How We Use Information */}
          <Card>
            <CardHeader>
              <CardTitle>2. How We Use Your Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p>We use the collected information for:</p>
              <ul className="list-disc pl-6 space-y-1">
                <li>Providing and maintaining our IT services</li>
                <li>Processing payments and managing accounts</li>
                <li>Providing technical support and troubleshooting</li>
                <li>Monitoring system performance and security</li>
                <li>Communicating service updates and notifications</li>
                <li>Improving our services and developing new features</li>
                <li>Complying with legal obligations</li>
              </ul>
            </CardContent>
          </Card>

          {/* Data Security */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Lock className="w-5 h-5" />
                3. Data Security
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <h4 className="font-semibold">3.1 Security Measures</h4>
              <p>We implement industry-standard security measures including:</p>
              <ul className="list-disc pl-6 space-y-1">
                <li>End-to-end encryption for data in transit and at rest</li>
                <li>Multi-factor authentication and access controls</li>
                <li>Regular security audits and vulnerability assessments</li>
                <li>24/7 security monitoring and incident response</li>
                <li>Employee security training and background checks</li>
              </ul>
              
              <h4 className="font-semibold">3.2 Data Centers</h4>
              <p>
                Our data is stored in secure, certified data centers with physical security controls, 
                redundant power systems, and environmental monitoring.
              </p>
            </CardContent>
          </Card>

          {/* Data Sharing */}
          <Card>
            <CardHeader>
              <CardTitle>4. Information Sharing</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p>We do not sell your personal information. We may share information only in these circumstances:</p>
              <ul className="list-disc pl-6 space-y-1">
                <li>With your explicit consent</li>
                <li>With trusted service providers who assist in our operations</li>
                <li>To comply with legal obligations or law enforcement requests</li>
                <li>To protect our rights, property, or safety</li>
                <li>In connection with a business transaction (merger, acquisition)</li>
              </ul>
            </CardContent>
          </Card>

          {/* Data Retention */}
          <Card>
            <CardHeader>
              <CardTitle>5. Data Retention</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p>
                We retain your information only as long as necessary to provide services and comply with 
                legal obligations. Account data is typically retained for:
              </p>
              <ul className="list-disc pl-6 space-y-1">
                <li>Active accounts: Duration of service agreement</li>
                <li>Closed accounts: 90 days for data export, then securely deleted</li>
                <li>Backup data: Up to 1 year for disaster recovery purposes</li>
                <li>Legal compliance: As required by applicable laws</li>
              </ul>
            </CardContent>
          </Card>

          {/* Your Rights */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Eye className="w-5 h-5" />
                6. Your Privacy Rights
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p>You have the right to:</p>
              <ul className="list-disc pl-6 space-y-1">
                <li>Access and review your personal information</li>
                <li>Correct inaccurate or incomplete data</li>
                <li>Request deletion of your personal information</li>
                <li>Export your data in a portable format</li>
                <li>Opt-out of marketing communications</li>
                <li>Lodge a complaint with privacy authorities</li>
              </ul>
              
              <p>
                To exercise these rights, please contact us at privacy@techflowit.com or through your 
                account settings.
              </p>
            </CardContent>
          </Card>

          {/* International Transfers */}
          <Card>
            <CardHeader>
              <CardTitle>7. International Data Transfers</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p>
                Your information may be transferred to and processed in countries other than Fiji. 
                We ensure appropriate safeguards are in place to protect your information in accordance 
                with this privacy policy.
              </p>
            </CardContent>
          </Card>

          {/* Contact Information */}
          <Card>
            <CardHeader>
              <CardTitle>8. Contact Us</CardTitle>
            </CardHeader>
            <CardContent>
              <p>
                If you have questions about this Privacy Policy or our data practices, please contact us:
              </p>
              <div className="mt-4 space-y-2">
                <p>Email: privacy@techflowit.com</p>
                <p>Phone: +679 XXX-XXXX</p>
                <p>Address: Suva, Fiji</p>
                <p>Data Protection Officer: dpo@techflowit.com</p>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex gap-4 pt-4">
            <Link to="/terms">
              <Button variant="outline">View Terms of Service</Button>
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