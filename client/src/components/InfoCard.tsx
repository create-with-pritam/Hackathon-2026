import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";

interface InfoCardProps {
  title: string;
  description?: string;
  icon?: LucideIcon;
  children?: React.ReactNode;
  className?: string;
}

export default function InfoCard({ title, description, icon: Icon, children, className = "" }: InfoCardProps) {
  return (
    <Card className={`hover-elevate ${className}`}>
      <CardHeader>
        {Icon && (
          <div className="mb-2">
            <Icon className="h-8 w-8 text-primary" />
          </div>
        )}
        <CardTitle className="text-xl">{title}</CardTitle>
        {description && <CardDescription>{description}</CardDescription>}
      </CardHeader>
      {children && <CardContent>{children}</CardContent>}
    </Card>
  );
}
