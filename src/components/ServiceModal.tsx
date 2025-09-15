import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Check, Clock, Users, Shield, ArrowRight } from "lucide-react";
import ContactModal from "./ContactModal";

interface Service {
  icon: React.ComponentType<any>;
  title: string;
  description: string;
  features: string[];
  pricing?: string;
  timeline?: string;
  benefits: string[];
}

interface ServiceModalProps {
  service: Service;
  trigger: React.ReactNode;
}

export default function ServiceModal({ service, trigger }: ServiceModalProps) {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {trigger}
      </DialogTrigger>
      <DialogContent className="sm:max-w-[600px] max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center gap-3 mb-2">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
              <service.icon className="w-6 h-6 text-primary" />
            </div>
            <DialogTitle className="text-2xl">{service.title}</DialogTitle>
          </div>
          <DialogDescription className="text-base">
            {service.description}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Key Features */}
          <div>
            <h4 className="font-semibold mb-3 flex items-center gap-2">
              <Shield className="w-4 h-4 text-primary" />
              Key Features
            </h4>
            <div className="grid grid-cols-1 gap-2">
              {service.features.map((feature, index) => (
                <div key={index} className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-green-500 flex-shrink-0" />
                  <span className="text-sm">{feature}</span>
                </div>
              ))}
            </div>
          </div>

          <Separator />

          {/* Benefits */}
          <div>
            <h4 className="font-semibold mb-3 flex items-center gap-2">
              <Users className="w-4 h-4 text-primary" />
              Business Benefits
            </h4>
            <div className="grid grid-cols-1 gap-2">
              {service.benefits.map((benefit, index) => (
                <div key={index} className="flex items-center gap-2">
                  <ArrowRight className="w-4 h-4 text-primary flex-shrink-0" />
                  <span className="text-sm">{benefit}</span>
                </div>
              ))}
            </div>
          </div>

          <Separator />

          {/* Service Details */}
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-4">
              {service.timeline && (
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">{service.timeline}</span>
                </div>
              )}
              {service.pricing && (
                <Badge variant="secondary">{service.pricing}</Badge>
              )}
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex gap-3 pt-4">
            <ContactModal
              trigger={
                <Button className="flex-1">
                  Get Free Consultation
                </Button>
              }
            />
            <Button variant="outline" className="flex-1">
              Learn More
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}