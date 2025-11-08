import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Mail, Phone, Users } from "lucide-react";

export default function Organizers() {
  const organizers = [
    {
      name: "Dr. [Name]",
      role: "Faculty Coordinator",
      department: "CSE Department",
      email: "faculty@nits.ac.in",
      phone: "+91-XXXX-XXXXXX"
    },
    {
      name: "[Student CR Name]",
      role: "Student Coordinator - Section A",
      department: "B.Tech CSE, 3rd Year",
      email: "cr.seca@nits.ac.in",
      phone: "+91-XXXX-XXXXXX"
    },
    {
      name: "[Student CR Name]",
      role: "Student Coordinator - Section B",
      department: "B.Tech CSE, 3rd Year",
      email: "cr.secb@nits.ac.in",
      phone: "+91-XXXX-XXXXXX"
    }
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <section className="py-16 md:py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Organizing Team</h1>
            <p className="text-lg text-muted-foreground">
              Meet the dedicated team behind Hackathon 2026
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="mb-12">
            <div className="flex items-center gap-3 mb-6">
              <Users className="h-8 w-8 text-primary" />
              <h2 className="text-3xl font-bold">Coordinators</h2>
            </div>
            <p className="text-muted-foreground">
              For any queries or clarifications, please contact our coordinators listed below.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {organizers.map((organizer, index) => (
              <Card key={index} className="hover-elevate">
                <CardHeader>
                  <CardTitle className="text-xl">{organizer.name}</CardTitle>
                  <p className="text-sm font-medium text-primary">{organizer.role}</p>
                  <p className="text-sm text-muted-foreground">{organizer.department}</p>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center gap-3 text-sm">
                    <Mail className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                    <a
                      href={`mailto:${organizer.email}`}
                      className="text-muted-foreground hover:text-primary transition-colors"
                      data-testid={`link-email-${index}`}
                    >
                      {organizer.email}
                    </a>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <Phone className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                    <a
                      href={`tel:${organizer.phone}`}
                      className="text-muted-foreground hover:text-primary transition-colors"
                      data-testid={`link-phone-${index}`}
                    >
                      {organizer.phone}
                    </a>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card className="mt-12 bg-primary/5 border-primary/20">
            <CardHeader>
              <CardTitle>Organizing Body</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <p className="text-sm">
                <span className="font-medium">Faculty Advisors:</span> Department of Computer Science & Engineering
              </p>
              <p className="text-sm">
                <span className="font-medium">Student Team:</span> 3rd Year B.Tech (CSE) Students, Sections A & B
              </p>
              <p className="text-sm">
                <span className="font-medium">Institution:</span> National Institute of Technology, Silchar
              </p>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
