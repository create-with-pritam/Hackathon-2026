import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Calendar, Users, Trophy } from "lucide-react";
import heroImage from "@assets/generated_images/Hero_background_hackathon_campus_3ff392df.png";

export default function Hero() {
  return (
    <div className="relative min-h-[75vh] flex items-center justify-center overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-black/70" />
      
      <div className="relative z-10 container mx-auto px-4 py-20 text-center">
        <div className="max-w-4xl mx-auto space-y-6">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white tracking-tight">
            Hackathon 2026
          </h1>
          <p className="text-xl md:text-2xl text-white/90 font-medium">
            National Institute of Technology, Silchar
          </p>
          <p className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto">
            Showcase your coding prowess in AI/ML challenges. Compete with the best minds across India.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Link href="/register" data-testid="button-hero-register">
              <Button size="lg" className="text-lg px-8 py-6 bg-primary hover:bg-primary/90 backdrop-blur-sm">
                Register Now
              </Button>
            </Link>
            <Link href="/rounds" data-testid="button-hero-learn-more">
              <Button size="lg" variant="outline" className="text-lg px-8 py-6 bg-white/10 backdrop-blur-sm border-white/20 text-white hover:bg-white/20">
                Learn More
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-8 max-w-3xl mx-auto">
            <div className="bg-white/10 backdrop-blur-md rounded-lg p-4 border border-white/20">
              <Trophy className="h-8 w-8 text-yellow-400 mx-auto mb-2" />
              <p className="text-white font-bold text-2xl">₹1,20,000</p>
              <p className="text-white/80 text-sm">Total Prize Pool</p>
            </div>
            <div className="bg-white/10 backdrop-blur-md rounded-lg p-4 border border-white/20">
              <Calendar className="h-8 w-8 text-blue-400 mx-auto mb-2" />
              <p className="text-white font-bold text-2xl">3 Rounds</p>
              <p className="text-white/80 text-sm">Jan - Feb 2026</p>
            </div>
            <div className="bg-white/10 backdrop-blur-md rounded-lg p-4 border border-white/20">
              <Users className="h-8 w-8 text-green-400 mx-auto mb-2" />
              <p className="text-white font-bold text-2xl">Up to 3</p>
              <p className="text-white/80 text-sm">Team Members</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
