import { Badge } from '@/components/ui/badge';
import { User, Target, ShieldCheck, Zap, Brain } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto py-8 sm:py-12 px-4 space-y-12 sm:space-y-20">
      {/* About the Platform Section */}
      <section className="space-y-8 sm:space-y-10">
        <div className="space-y-3 sm:space-y-4 text-center">
          <Badge variant="outline" className="px-4 py-1 border-primary/30 text-primary font-bold text-[9px] sm:text-[10px] uppercase tracking-widest">THE MANIFESTO</Badge>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tighter uppercase leading-none">India Accountability Lab</h1>
          <p className="text-base sm:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            A civic thinking platform built for people who believe that real change begins with clarity, 
            accountability, and responsibility — not outrage, noise, or ideology.
          </p>
        </div>

        <div className="prose prose-slate max-w-none text-base sm:text-lg leading-relaxed text-muted-foreground space-y-6 sm:space-y-8 px-2">
          <p>
            This platform exists to address a simple but uncomfortable truth: many of our social, economic, 
            environmental, and institutional problems persist not because solutions don’t exist, but because 
            problems are poorly framed, responsibility is diffused, and public discourse rewards reaction over reflection.
          </p>

          <div className="bg-muted/30 p-6 sm:p-8 rounded-[1.5rem] sm:rounded-[2rem] border border-dashed border-primary/20">
            <h3 className="text-foreground font-black text-lg sm:text-xl mb-6 uppercase tracking-tight flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-primary" />
              What India Accountability Lab Is Not:
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 text-[10px] sm:text-xs font-bold uppercase tracking-widest text-primary/70 list-none p-0">
              <li className="flex items-center justify-center gap-2 bg-background p-3 sm:p-4 rounded-xl border text-center leading-none">Not Social Media</li>
              <li className="flex items-center justify-center gap-2 bg-background p-3 sm:p-4 rounded-xl border text-center leading-none">Not Political Shouting</li>
              <li className="flex items-center justify-center gap-2 bg-background p-3 sm:p-4 rounded-xl border text-center leading-none">Not a Complaint Forum</li>
            </ul>
          </div>

          <p>
            It is a structured environment where individuals from diverse fields — technology, education, health, 
            policy, business, environment, and society — can:
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
            <FeatureItem icon={Target} text="Frame problems clearly" />
            <FeatureItem icon={ShieldCheck} text="Articulate responsible solutions" />
            <FeatureItem icon={Brain} text="Think in systems, not slogans" />
            <FeatureItem icon={Zap} text="Prioritize quality of life over validation" />
          </div>
        </div>

        <div className="pt-8 sm:pt-10 border-t px-2">
          <h3 className="text-xl sm:text-2xl font-black mb-6 sm:mb-8 uppercase tracking-tighter">Our aim is a high-trust society:</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
            <AimCard title="Productive Economy" text="High productivity and low greed with a fair and humane economy." />
            <AimCard title="Real Innovation" text="Innovation driven by necessity, not hype." />
            <AimCard title="Human Values" text="Religion reduced to common sense, scientific temper, empathy, and love." />
            <AimCard title="Collective Responsibility" text="An experiment to move from complaint to contribution, and from survival to conscious living." />
          </div>
        </div>
      </section>

      {/* About Me Section */}
      <section className="bg-card border rounded-[1.5rem] sm:rounded-[2.5rem] p-8 sm:p-12 space-y-8 sm:space-y-10 shadow-sm relative overflow-hidden mx-2 sm:mx-0">
        <div className="absolute top-0 right-0 p-8 opacity-5 pointer-events-none">
          <User className="h-32 w-32 sm:h-48 sm:w-48" />
        </div>
        
        <div className="space-y-3 sm:space-y-4 relative z-10">
          <Badge className="bg-primary text-primary-foreground font-black text-[9px] sm:text-[10px] uppercase tracking-widest">FOUNDER & CURATOR</Badge>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight uppercase leading-none">Ashwani Raj</h2>
          <p className="text-base sm:text-lg text-muted-foreground font-medium uppercase tracking-tight">
            Product-thinking enthusiast and curator of clarity.
          </p>
        </div>

        <div className="prose prose-slate max-w-none text-muted-foreground space-y-6 relative z-10 text-sm sm:text-base leading-relaxed">
          <p>
            I am deeply interested in systems, human behavior, and accountability. My approach to 
            problem-solving is shaped by a lifetime of observation.
          </p>
          
          <div className="p-5 sm:p-6 bg-primary/5 border-l-4 border-primary rounded-r-xl sm:rounded-r-2xl italic text-sm sm:text-base leading-relaxed text-foreground">
            "For most of my life, I was a chronic stammerer. Improvement didn’t come from force or surface-level techniques — 
            it came from observing patterns beneath the problem: fear, anticipation, identity, and nervous system responses."
          </div>

          <p>
            That experience fundamentally changed how I see challenges. I learned that most problems are 
            symptoms, not roots; outcomes improve when causes are understood; and awareness precedes effective action.
          </p>

          <p>
            Today, I apply this thinking to larger systems — society, education, governance, and technology. 
            India Accountability Lab is an extension of this philosophy — a space where ideas matter more than 
            identity, and responsibility matters more than opinion.
          </p>
        </div>
      </section>
    </div>
  );
}

function FeatureItem({ icon: Icon, text }: { icon: any; text: string }) {
  return (
    <div className="flex items-center gap-3 sm:gap-4 p-4 border rounded-xl sm:rounded-2xl bg-muted/20">
      <div className="h-8 w-8 sm:h-10 sm:w-10 rounded-lg sm:rounded-xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
        <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
      </div>
      <span className="font-bold text-xs sm:text-sm text-foreground uppercase tracking-tight leading-tight">{text}</span>
    </div>
  );
}

function AimCard({ title, text }: { title: string; text: string }) {
  return (
    <div className="space-y-1.5 sm:space-y-2">
      <h4 className="font-black text-foreground uppercase tracking-tighter text-sm sm:text-base">{title}</h4>
      <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed font-medium">{text}</p>
    </div>
  );
}
