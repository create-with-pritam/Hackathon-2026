import Hero from "@/components/Hero";
import InfoCard from "@/components/InfoCard";
import { Target, Users, Lightbulb, Trophy, Calendar, ArrowRight } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";

export default function Home() {
  const highlights = [
    {
      icon: Lightbulb,
      title: "Innovation Focus",
      description: "Work on real-world AI/ML problems and showcase cutting-edge solutions"
    },
    {
      icon: Users,
      title: "Collaborative Problem-Solving",
      description: "Team up with talented individuals and learn from each other"
    },
    {
      icon: Target,
      title: "Identify Top Talent",
      description: "Stand out among the best minds in the tech community"
    },
    {
      icon: Trophy,
      title: "Win Big",
      description: "Compete for prizes worth ₹1,20,000 and gain recognition"
    }
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <Hero />
      
      <section className="py-16 md:py-20 container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Participate?</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Hackathon 2026 offers a unique opportunity to showcase your skills on a national platform
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {highlights.map((item, index) => (
            <InfoCard
              key={index}
              title={item.title}
              description={item.description}
              icon={item.icon}
            />
          ))}
        </div>
      </section>

      <section className="py-16 md:py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <Calendar className="h-12 w-12 text-primary mx-auto mb-4" />
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Competition Timeline</h2>
              <p className="text-muted-foreground">Three exciting rounds from January to February 2026</p>
            </div>
            
            <div className="space-y-6">
              <div className="flex gap-4 items-start">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                  1
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-lg mb-1">Round 1 - Online Screening</h3>
                  <p className="text-sm text-muted-foreground mb-2">January 2026 (Second Week)</p>
                  <p className="text-sm">MCQs, aptitude, and basic coding questions. Top 75% advance.</p>
                </div>
              </div>
              
              <div className="flex gap-4 items-start">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                  2
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-lg mb-1">Round 2 - Coding Challenge</h3>
                  <p className="text-sm text-muted-foreground mb-2">February 2026 (First Week)</p>
                  <p className="text-sm">AI/ML problem statements. Best teams move to finals.</p>
                </div>
              </div>
              
              <div className="flex gap-4 items-start">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                  3
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-lg mb-1">Round 3 - Final Hackathon</h3>
                  <p className="text-sm text-muted-foreground mb-2">February 2026 (Last Week) - Offline at NIT Silchar</p>
                  <p className="text-sm">Real-time problem-solving challenge. Winners announced!</p>
                </div>
              </div>
            </div>
            
            <div className="text-center mt-12">
              <Link href="/rounds" data-testid="link-view-details">
                <Button variant="outline" size="lg">
                  View Detailed Information <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Join?</h2>
          <p className="text-lg text-muted-foreground mb-8">
            Registration closes on December 30, 2025. Don't miss this opportunity!
          </p>
          <Link href="/register" data-testid="button-cta-register">
            <Button size="lg" className="text-lg px-8 py-6">
              Register Your Team Now
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
