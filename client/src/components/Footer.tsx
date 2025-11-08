import { Link } from "wouter";
import { Mail, Phone, MapPin, Github, Linkedin, Twitter } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t bg-muted/30 mt-auto">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <h3 className="font-bold text-lg mb-4">Hackathon 2026</h3>
            <p className="text-sm text-muted-foreground mb-4">
              National Institute of Technology, Silchar - A premier technical institution fostering innovation and excellence.
            </p>
            <div className="flex gap-3">
              <a href="#" className="text-muted-foreground hover:text-foreground transition-colors" aria-label="GitHub" data-testid="link-github">
                <Github className="h-5 w-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-foreground transition-colors" aria-label="LinkedIn" data-testid="link-linkedin">
                <Linkedin className="h-5 w-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-foreground transition-colors" aria-label="Twitter" data-testid="link-twitter">
                <Twitter className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-bold text-sm mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/about" className="text-muted-foreground hover:text-foreground transition-colors" data-testid="footer-link-about">About</Link></li>
              <li><Link href="/rounds" className="text-muted-foreground hover:text-foreground transition-colors" data-testid="footer-link-rounds">Rounds</Link></li>
              <li><Link href="/prizes" className="text-muted-foreground hover:text-foreground transition-colors" data-testid="footer-link-prizes">Prizes</Link></li>
              <li><Link href="/register" className="text-muted-foreground hover:text-foreground transition-colors" data-testid="footer-link-register">Register</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-sm mb-4">Contact</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <Mail className="h-4 w-4 mt-0.5 text-muted-foreground flex-shrink-0" />
                <span className="text-muted-foreground">hackathon@nits.ac.in</span>
              </li>
              <li className="flex items-start gap-2">
                <Phone className="h-4 w-4 mt-0.5 text-muted-foreground flex-shrink-0" />
                <span className="text-muted-foreground">+91-XXXX-XXXXXX</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 mt-0.5 text-muted-foreground flex-shrink-0" />
                <span className="text-muted-foreground">NIT Silchar, Assam 788010</span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-sm mb-4">Bank Details</h3>
            <div className="text-sm space-y-1 text-muted-foreground">
              <p><span className="font-medium text-foreground">Bank:</span> SBI, NIT Silchar</p>
              <p><span className="font-medium text-foreground">IFSC:</span> SBIN0007061</p>
              <p><span className="font-medium text-foreground">MICR:</span> 788002004</p>
              <p className="text-xs mt-3">
                <a 
                  href="https://drive.google.com/drive/folders/1qFbqZEvzw1q4-XNIMRS90bAOinRulvIZ" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-primary hover:underline"
                  data-testid="link-submission"
                >
                  Submission Drive →
                </a>
              </p>
            </div>
          </div>
        </div>

        <div className="border-t mt-8 pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} National Institute of Technology, Silchar. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
