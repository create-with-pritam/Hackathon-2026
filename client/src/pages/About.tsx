import InfoCard from "@/components/InfoCard";
import { Award, Globe, BookOpen, Target, Lightbulb, Users2, Trophy, Eye } from "lucide-react";

export default function About() {
  const achievements = [
    { label: "NIRF Engineering Ranking", value: "40" },
    { label: "NIRF Overall Ranking", value: "92" },
    { label: "QS Asia Ranking 2025", value: "541" },
    { label: "Green Metric Ranking 2022", value: "205" }
  ];

  const objectives = [
    {
      icon: Lightbulb,
      title: "Encourage Innovation",
      description: "Foster AI/ML-driven solutions to real-world problems"
    },
    {
      icon: Users2,
      title: "Collaborative Problem-Solving",
      description: "Build teamwork and collaborative coding skills"
    },
    {
      icon: Trophy,
      title: "Identify Top Talent",
      description: "Discover creative thinkers in the tech community"
    },
    {
      icon: Eye,
      title: "Real-World Exposure",
      description: "Provide hands-on problem-solving environments"
    }
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <section className="py-16 md:py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">About Hackathon 2026</h1>
            <p className="text-lg text-muted-foreground">
              A national-level coding competition organized by NIT Silchar to promote innovation and excellence
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <Award className="h-12 w-12 text-primary mb-4" />
              <h2 className="text-3xl font-bold mb-4">About NIT Silchar</h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  National Institute of Technology, Silchar was established in 1967 as a Regional Engineering College. 
                  It was upgraded to National Institute of Technology in 2002 and declared an Institute of National 
                  Importance under the NIT Act of 2007.
                </p>
                <p>
                  NIT Silchar stands out for its excellence in education, research, and innovation, consistently 
                  ranking among India's top engineering institutes.
                </p>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              {achievements.map((item, index) => (
                <div 
                  key={index}
                  className="bg-card border border-card-border rounded-lg p-6 text-center hover-elevate"
                >
                  <p className="text-3xl font-bold text-primary mb-1">{item.value}</p>
                  <p className="text-sm text-muted-foreground">{item.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <Target className="h-12 w-12 text-primary mx-auto mb-4" />
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Event Objectives</h2>
              <p className="text-muted-foreground">
                Hackathon 2026 aims to provide a national platform for students, researchers, and tech-enthusiasts 
                to showcase their coding and problem-solving skills
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {objectives.map((item, index) => (
                <InfoCard
                  key={index}
                  title={item.title}
                  description={item.description}
                  icon={item.icon}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <Globe className="h-12 w-12 text-primary mx-auto mb-4" />
              <h3 className="font-bold text-lg mb-2">National Platform</h3>
              <p className="text-sm text-muted-foreground">
                Compete with top talent from across India
              </p>
            </div>
            <div className="text-center">
              <BookOpen className="h-12 w-12 text-primary mx-auto mb-4" />
              <h3 className="font-bold text-lg mb-2">Learning Focus</h3>
              <p className="text-sm text-muted-foreground">
                Gain exposure to AI, ML, and emerging technologies
              </p>
            </div>
            <div className="text-center">
              <Award className="h-12 w-12 text-primary mx-auto mb-4" />
              <h3 className="font-bold text-lg mb-2">Recognition</h3>
              <p className="text-sm text-muted-foreground">
                Certificates and prizes for outstanding performance
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
