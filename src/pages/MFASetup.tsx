import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { Shield, Smartphone, Key, QrCode, Copy, Check, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

export default function MFASetup() {
  const [step, setStep] = useState(1);
  const [verificationCode, setVerificationCode] = useState("");
  const [isVerifying, setIsVerifying] = useState(false);
  const [backupCodes] = useState([
    "A1B2-C3D4-E5F6",
    "G7H8-I9J0-K1L2", 
    "M3N4-O5P6-Q7R8",
    "S9T0-U1V2-W3X4",
    "Y5Z6-A7B8-C9D0"
  ]);
  const [copiedCodes, setCopiedCodes] = useState(false);
  const { toast } = useToast();

  const secretKey = "JBSWY3DPEHPK3PXP"; // Example secret key
  const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=otpauth://totp/TechFlow%20IT:user@example.com?secret=${secretKey}&issuer=TechFlow%20IT`;

  const handleVerification = async () => {
    if (!verificationCode || verificationCode.length !== 6) {
      toast({
        title: "Invalid Code",
        description: "Please enter a 6-digit verification code.",
        variant: "destructive",
      });
      return;
    }

    setIsVerifying(true);
    
    // Simulate verification
    setTimeout(() => {
      setIsVerifying(false);
      setStep(3);
      toast({
        title: "MFA Enabled Successfully!",
        description: "Your account is now protected with two-factor authentication.",
      });
    }, 2000);
  };

  const copyBackupCodes = () => {
    const codesText = backupCodes.join("\n");
    navigator.clipboard.writeText(codesText);
    setCopiedCodes(true);
    toast({
      title: "Backup Codes Copied",
      description: "Save these codes in a secure location.",
    });
  };

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <Card className="w-full max-w-md">
            <CardHeader className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-primary" />
              </div>
              <CardTitle>Enable Two-Factor Authentication</CardTitle>
              <CardDescription>
                Secure your account with an additional layer of protection
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-center gap-3 p-3 border rounded-lg">
                  <Smartphone className="w-5 h-5 text-primary" />
                  <div>
                    <p className="font-medium">Authenticator App</p>
                    <p className="text-sm text-muted-foreground">Google Authenticator, Authy, or similar</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-3 p-3 border rounded-lg opacity-50">
                  <Key className="w-5 h-5" />
                  <div>
                    <p className="font-medium">SMS (Coming Soon)</p>
                    <p className="text-sm text-muted-foreground">Text message verification</p>
                  </div>
                </div>
              </div>

              <Button onClick={() => setStep(2)} className="w-full">
                Continue with Authenticator App
              </Button>
              
              <div className="text-center">
                <Link to="/dashboard" className="text-sm text-muted-foreground hover:text-foreground">
                  Skip for now
                </Link>
              </div>
            </CardContent>
          </Card>
        );

      case 2:
        return (
          <Card className="w-full max-w-md">
            <CardHeader className="text-center">
              <CardTitle>Scan QR Code</CardTitle>
              <CardDescription>
                Use your authenticator app to scan this QR code
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex justify-center">
                <div className="p-4 bg-white rounded-lg border">
                  <img src={qrCodeUrl} alt="QR Code for MFA setup" className="w-48 h-48" />
                </div>
              </div>
              
              <div className="space-y-2">
                <Label>Or enter this code manually:</Label>
                <div className="flex items-center gap-2">
                  <Input value={secretKey} readOnly className="font-mono text-sm" />
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      navigator.clipboard.writeText(secretKey);
                      toast({ title: "Copied to clipboard" });
                    }}
                  >
                    <Copy className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              <Separator />

              <div className="space-y-4">
                <Label htmlFor="verification">Enter 6-digit code from your app:</Label>
                <Input
                  id="verification"
                  type="number"
                  placeholder="000000"
                  value={verificationCode}
                  onChange={(e) => setVerificationCode(e.target.value)}
                  maxLength={6}
                  className="text-center text-lg font-mono"
                />
                
                <Button
                  onClick={handleVerification}
                  disabled={isVerifying || verificationCode.length !== 6}
                  className="w-full"
                >
                  {isVerifying ? "Verifying..." : "Verify & Enable MFA"}
                </Button>
              </div>
            </CardContent>
          </Card>
        );

      case 3:
        return (
          <Card className="w-full max-w-md">
            <CardHeader className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Check className="w-8 h-8 text-green-600" />
              </div>
              <CardTitle>MFA Enabled Successfully!</CardTitle>
              <CardDescription>
                Save these backup codes in a secure location
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <Label>Backup Recovery Codes</Label>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={copyBackupCodes}
                    className="flex items-center gap-2"
                  >
                    {copiedCodes ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                    {copiedCodes ? "Copied" : "Copy All"}
                  </Button>
                </div>
                
                <div className="grid grid-cols-1 gap-2 p-4 bg-muted/30 rounded-lg">
                  {backupCodes.map((code, index) => (
                    <div key={index} className="font-mono text-sm text-center p-2 bg-background rounded">
                      {code}
                    </div>
                  ))}
                </div>
                
                <div className="text-xs text-muted-foreground space-y-1">
                  <p>• Each code can only be used once</p>
                  <p>• Keep these codes secure and accessible</p>
                  <p>• Use them if you lose access to your authenticator app</p>
                </div>
              </div>

              <Button asChild className="w-full">
                <Link to="/dashboard">
                  Continue to Dashboard
                </Link>
              </Button>
            </CardContent>
          </Card>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted/20 flex items-center justify-center p-4">
      <div className="w-full max-w-md space-y-6">
        {/* Header */}
        <div className="text-center space-y-2">
          <Link to="/dashboard" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-4">
            <ArrowLeft className="w-4 h-4" />
            Back to Dashboard
          </Link>
          
          <div className="flex items-center justify-center gap-2">
            {[1, 2, 3].map((stepNumber) => (
              <div key={stepNumber} className="flex items-center">
                <div className={`
                  w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium
                  ${step >= stepNumber 
                    ? 'bg-primary text-primary-foreground' 
                    : 'bg-muted text-muted-foreground'
                  }
                `}>
                  {step > stepNumber ? <Check className="w-4 h-4" /> : stepNumber}
                </div>
                {stepNumber < 3 && (
                  <div className={`w-8 h-0.5 mx-2 ${step > stepNumber ? 'bg-primary' : 'bg-muted'}`} />
                )}
              </div>
            ))}
          </div>
        </div>

        {renderStep()}
        
        {/* Footer */}
        <div className="text-center text-xs text-muted-foreground">
          <p>By enabling MFA, you agree to our <Link to="/terms" className="text-primary hover:underline">Terms of Service</Link></p>
          <p>and <Link to="/privacy" className="text-primary hover:underline">Privacy Policy</Link></p>
        </div>
      </div>
    </div>
  );
}