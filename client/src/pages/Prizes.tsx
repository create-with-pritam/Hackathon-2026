import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Trophy, Award, Medal, Star } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default function Prizes() {
  const topPrizes = [
    {
      position: "1st",
      amount: "₹50,000",
      icon: Trophy,
      color: "text-yellow-500",
      bgColor: "bg-yellow-500/10"
    },
    {
      position: "2nd",
      amount: "₹40,000",
      icon: Medal,
      color: "text-gray-400",
      bgColor: "bg-gray-400/10"
    },
    {
      position: "3rd",
      amount: "₹30,000",
      icon: Medal,
      color: "text-amber-600",
      bgColor: "bg-amber-600/10"
    }
  ];

  const certificates = [
    {
      title: "Participation Certificate",
      icon: Award,
      criteria: "All registered participants",
      description: "Awarded to every team that completes the registration process"
    },
    {
      title: "Appreciation Certificate",
      icon: Star,
      criteria: "50% marks or Top 75%",
      description: "For participants securing at least 50% marks or ranking in the top 75%"
    },
    {
      title: "Outstanding Performance Certificate",
      icon: Trophy,
      criteria: "Top 10% (≥80% score)",
      description: "For exceptional performers scoring 80% or above"
    }
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <section className="py-16 md:py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Prizes & Recognition</h1>
            <p className="text-lg text-muted-foreground">
              Compete for exciting prizes and certificates of achievement
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Top 3 Winning Teams</h2>
            <p className="text-muted-foreground">Total Prize Pool: ₹1,20,000</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
            {topPrizes.map((prize) => {
              const Icon = prize.icon;
              return (
                <Card key={prize.position} className="hover-elevate text-center">
                  <CardHeader>
                    <div className={`w-20 h-20 mx-auto rounded-full ${prize.bgColor} flex items-center justify-center mb-4`}>
                      <Icon className={`h-10 w-10 ${prize.color}`} />
                    </div>
                    <CardTitle className="text-2xl">{prize.position} Prize</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-4xl font-bold text-primary mb-2" data-testid={`text-prize-${prize.position}`}>
                      {prize.amount}
                    </p>
                    <p className="text-sm text-muted-foreground">+ Certificate of Achievement</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Certificates</h2>
            <p className="text-muted-foreground">Recognition for all participants based on performance</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {certificates.map((cert) => {
              const Icon = cert.icon;
              return (
                <Card key={cert.title} className="hover-elevate">
                  <CardHeader>
                    <Icon className="h-8 w-8 text-primary mb-2" />
                    <CardTitle className="text-lg">{cert.title}</CardTitle>
                    <CardDescription>
                      <Badge variant="outline" className="mt-2">{cert.criteria}</Badge>
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">{cert.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl">Additional Benefits</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-primary text-xs">✓</span>
                    </div>
                    <div>
                      <p className="font-medium">Free Accommodation</p>
                      <p className="text-sm text-muted-foreground">For participants during the final offline round at NIT Silchar</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-primary text-xs">✓</span>
                    </div>
                    <div>
                      <p className="font-medium">Local Visit</p>
                      <p className="text-sm text-muted-foreground">Opportunity to explore local attractions in Silchar, Assam</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-primary text-xs">✓</span>
                    </div>
                    <div>
                      <p className="font-medium">Academic Interaction</p>
                      <p className="text-sm text-muted-foreground">Engage with esteemed academicians and industry experts</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-primary text-xs">✓</span>
                    </div>
                    <div>
                      <p className="font-medium">Gala Dinner</p>
                      <p className="text-sm text-muted-foreground">Conference gala dinner with networking opportunities</p>
                    </div>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
