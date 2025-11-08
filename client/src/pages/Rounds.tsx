import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Monitor, Code, MapPin, CheckCircle, ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default function Rounds() {
  const rounds = [
    {
      number: 1,
      title: "Online Screening Round",
      mode: "Online",
      icon: Monitor,
      date: "January 2026 (Second Week)",
      objective: "Screening round with MCQs, aptitude, and basic coding questions",
      details: [
        "Multiple Choice Questions on programming concepts",
        "Aptitude and logical reasoning tests",
        "Basic coding challenges",
        "Duration: 2-3 hours"
      ],
      qualification: "Top performers securing 50% marks or ranking in the top 75% advance to Round 2"
    },
    {
      number: 2,
      title: "Coding Challenge",
      mode: "Online",
      icon: Code,
      date: "February 2026 (First Week)",
      objective: "Problem statements based on coding and AI/ML applications",
      details: [
        "Advanced algorithmic problems",
        "AI/ML application challenges",
        "Data structure optimization",
        "Real-world problem scenarios"
      ],
      qualification: "Top teams will be shortlisted for the final round"
    },
    {
      number: 3,
      title: "Final Hackathon",
      mode: "Offline",
      icon: MapPin,
      date: "February 2026 (Last Week)",
      venue: "NIT Silchar Campus, Assam",
      objective: "Final hackathon challenge with real-time problem-solving",
      details: [
        "24-hour intensive hackathon",
        "Real-time problem statements",
        "Team collaboration on-site",
        "Live presentations to judges",
        "Free accommodation provided"
      ],
      qualification: "Winners announced at closing ceremony",
      special: true
    }
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <section className="py-16 md:py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Competition Rounds</h1>
            <p className="text-lg text-muted-foreground">
              Three challenging rounds designed to test your coding skills and problem-solving abilities
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 container mx-auto px-4">
        <div className="max-w-5xl mx-auto space-y-8">
          {rounds.map((round) => {
            const Icon = round.icon;
            return (
              <Card key={round.number} className={`hover-elevate ${round.special ? 'border-primary' : ''}`}>
                <CardHeader>
                  <div className="flex items-start justify-between gap-4 flex-wrap">
                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0 w-14 h-14 rounded-lg bg-primary text-primary-foreground flex items-center justify-center font-bold text-xl">
                        {round.number}
                      </div>
                      <div>
                        <div className="flex items-center gap-2 mb-2">
                          <CardTitle className="text-2xl">{round.title}</CardTitle>
                          {round.special && <Badge variant="default">Final Round</Badge>}
                        </div>
                        <CardDescription className="text-base">{round.objective}</CardDescription>
                      </div>
                    </div>
                    <Icon className="h-10 w-10 text-primary" />
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground mb-1">Date</p>
                      <p className="font-medium" data-testid={`text-round-${round.number}-date`}>{round.date}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground mb-1">Mode</p>
                      <Badge variant="outline">{round.mode}</Badge>
                    </div>
                  </div>
                  
                  {round.venue && (
                    <div>
                      <p className="text-sm font-medium text-muted-foreground mb-1">Venue</p>
                      <p className="font-medium">{round.venue}</p>
                    </div>
                  )}
                  
                  <div>
                    <p className="text-sm font-medium text-muted-foreground mb-2">Round Details</p>
                    <ul className="space-y-2">
                      {round.details.map((detail, index) => (
                        <li key={index} className="flex items-start gap-2 text-sm">
                          <CheckCircle className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="pt-4 border-t">
                    <div className="flex items-start gap-2">
                      <ArrowRight className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="text-sm font-medium mb-1">Qualification Criteria</p>
                        <p className="text-sm text-muted-foreground">{round.qualification}</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto bg-card border border-card-border rounded-lg p-8">
            <h2 className="text-2xl font-bold mb-4">Team Requirements</h2>
            <div className="space-y-4 text-muted-foreground">
              <div className="flex items-start gap-3">
                <CheckCircle className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                <p><strong className="text-foreground">Team Size:</strong> Up to 3 members per team</p>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                <p><strong className="text-foreground">Eligibility:</strong> Students from UG/PG/PhD backgrounds</p>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                <p><strong className="text-foreground">Registration Fee:</strong> ₹2,000 per team</p>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                <p><strong className="text-foreground">Deadline:</strong> December 30, 2025</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
