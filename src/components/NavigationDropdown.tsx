import { ChevronDown } from "lucide-react";
import { Link } from "react-router-dom";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { cn } from "@/lib/utils";

const services = [
  {
    title: "Cloud Solutions",
    description: "Seamless migration and management of your cloud infrastructure",
    href: "/services/cloud"
  },
  {
    title: "Cybersecurity Services", 
    description: "Comprehensive security solutions and threat protection",
    href: "/services/cybersecurity"
  },
  {
    title: "ERPNext SaaS",
    description: "Complete business management platform",
    href: "/services/erpnext"
  },
  {
    title: "24/7 IT Support",
    description: "Round-the-clock technical support and monitoring",
    href: "/services/support"
  },
  {
    title: "Network Management",
    description: "Proactive network monitoring and optimization",
    href: "/services/network"
  },
  {
    title: "Data Backup & Recovery",
    description: "Automated backups and disaster recovery solutions",
    href: "/services/backup"
  }
];

const solutions = [
  {
    title: "Small Business",
    description: "Tailored IT solutions for growing businesses",
    href: "/solutions/small-business"
  },
  {
    title: "Enterprise",
    description: "Scalable solutions for large organizations",
    href: "/solutions/enterprise"
  },
  {
    title: "Healthcare",
    description: "HIPAA-compliant IT solutions for healthcare",
    href: "/solutions/healthcare"
  },
  {
    title: "Finance",
    description: "Secure financial services technology",
    href: "/solutions/finance"
  }
];

const about = [
  {
    title: "Our Story",
    description: "Learn about TechFlow IT's journey and mission",
    href: "/about"
  },
  {
    title: "Leadership Team",
    description: "Meet our experienced technology leaders",
    href: "/about/team"
  },
  {
    title: "Careers",
    description: "Join our growing team of IT professionals",
    href: "/careers"
  },
  {
    title: "Partnerships",
    description: "Our strategic technology partnerships",
    href: "/about/partnerships"
  }
];

interface ListItemProps {
  title: string;
  description: string;
  href: string;
}

const ListItem = ({ title, description, href }: ListItemProps) => {
  return (
    <Link to={href}>
      <NavigationMenuLink className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground">
        <div className="text-sm font-medium leading-none">{title}</div>
        <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
          {description}
        </p>
      </NavigationMenuLink>
    </Link>
  );
};

export default function NavigationDropdown() {
  return (
    <NavigationMenu className="hidden md:flex">
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuTrigger className="text-muted-foreground hover:text-foreground">
            Services
          </NavigationMenuTrigger>
          <NavigationMenuContent>
            <div className="grid w-[600px] grid-cols-2 gap-3 p-4">
              {services.map((service) => (
                <ListItem
                  key={service.title}
                  title={service.title}
                  description={service.description}
                  href={service.href}
                />
              ))}
            </div>
          </NavigationMenuContent>
        </NavigationMenuItem>

        <NavigationMenuItem>
          <NavigationMenuTrigger className="text-muted-foreground hover:text-foreground">
            Solutions
          </NavigationMenuTrigger>
          <NavigationMenuContent>
            <div className="grid w-[400px] grid-cols-1 gap-3 p-4">
              {solutions.map((solution) => (
                <ListItem
                  key={solution.title}
                  title={solution.title}
                  description={solution.description}
                  href={solution.href}
                />
              ))}
            </div>
          </NavigationMenuContent>
        </NavigationMenuItem>

        <NavigationMenuItem>
          <NavigationMenuTrigger className="text-muted-foreground hover:text-foreground">
            About Us
          </NavigationMenuTrigger>
          <NavigationMenuContent>
            <div className="grid w-[400px] grid-cols-1 gap-3 p-4">
              {about.map((item) => (
                <ListItem
                  key={item.title}
                  title={item.title}
                  description={item.description}
                  href={item.href}
                />
              ))}
            </div>
          </NavigationMenuContent>
        </NavigationMenuItem>

        <NavigationMenuItem>
          <Link to="/contact">
            <NavigationMenuLink className="text-muted-foreground hover:text-foreground transition-colors px-3 py-2">
              Contact
            </NavigationMenuLink>
          </Link>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  );
}