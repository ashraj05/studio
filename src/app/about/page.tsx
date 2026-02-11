import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Lightbulb, User, Target, ShieldCheck, Scale, Zap, Eye, Brain } from 'lucide-react';
import Image from 'next/image';

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto py-12 px-4 space-y-20">
      {/* About the Platform Section */}
      <section className="space-y-10">
        <div className="space-y-4 text-center">
          <Badge variant="outline" className="px-4 py-1 border-primary/30 text-primary font-bold">THE MANIFESTO</Badge>
          <h1 className="text-4xl md:text-5xl font-black tracking-tighter">India Accountability Lab</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            A civic thinking platform built for people who believe that real change begins with clarity, 
            accountability, and responsibility — not outrage, noise, or ideology.
          </p>
        </div>

        <div className="prose prose-slate max-w-none text-lg leading-relaxed text-muted-foreground space-y-6">
          <p>
            This platform exists to address a simple but uncomfortable truth: many of our social, economic, 
            environmental, and institutional problems persist not because solutions don’t exist, but because 
            problems are poorly framed, responsibility is diffused, and public discourse rewards reaction over reflection.
          </p>

          <div className="bg-muted/30 p-8 rounded-3xl border border-dashed border-primary/20">
            <h3 className="text-foreground font-black text-xl mb-6 uppercase tracking-tight flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-primary" />
              What India Accountability Lab Is Not:
            </h3>
            <ul className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm font-bold uppercase tracking-widest text-primary/70">
              <li className="flex items-center gap-2 bg-background p-4 rounded-xl border">Not Social Media</li>
              <li className="flex items-center gap-2 bg-background p-4 rounded-xl border">Not Political Shouting</li>
              <li className="flex items-center gap-2 bg-background p-4 rounded-xl border">Not a Complaint Forum</li>
            </ul>
          </div>

          <p>
            It is a structured environment where individuals from diverse fields — technology, education, health, 
            policy, business, environment, and society — can:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FeatureItem icon={Target} text="Frame problems clearly" />
            <FeatureItem icon={ShieldCheck} text="Articulate responsible solutions" />
            <FeatureItem icon={Brain} text="Think in systems, not slogans" />
            <FeatureItem icon={Zap} text="Prioritize long-term quality of life over short-term validation" />
          </div>
        </div>

        <div className="pt-10 border-t">
          <h3 className="text-2xl font-black mb-8">Our aim is to contribute toward a high-trust society:</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <AimCard title="Productive Economy" text="High productivity and low greed with a fair and humane economy." />
            <AimCard title="Real Innovation" text="Innovation driven by necessity, not hype." />
            <AimCard title="Human Values" text="Religion reduced to common sense, scientific temper, empathy, and love." />
            <AimCard title="Collective Responsibility" text="An experiment to move from complaint to contribution, and from survival to conscious living." />
          </div>
        </div>
      </section>

      {/* About Me Section */}
      <section className="bg-card border rounded-3xl p-8 md:p-12 space-y-10 shadow-sm relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-5">
          <User className="h-48 w-48" />
        </div>
        
        <div className="space-y-4">
          <Badge className="bg-primary text-primary-foreground font-bold">FOUNDER & CURATOR</Badge>
          <h2 className="text-3xl md:text-4xl font-black tracking-tight">Ashwani Raj</h2>
          <p className="text-lg text-muted-foreground font-medium">
            Product-thinking enthusiast and curator of clarity.
          </p>
        </div>

        <div className="prose prose-slate max-w-none text-muted-foreground space-y-6">
          <p>
            I am deeply interested in systems, human behavior, and accountability. My approach to 
            problem-solving is shaped by a lifetime of observation.
          </p>
          
          <div className="p-6 bg-primary/5 border-l-4 border-primary rounded-r-2xl italic">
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
    <div className="flex items-center gap-4 p-4 border rounded-2xl bg-muted/20">
      <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
        <Icon className="h-5 w-5" />
      </div>
      <span className="font-bold text-sm text-foreground">{text}</span>
    </div>
  );
}

function AimCard({ title, text }: { title: string; text: string }) {
  return (
    <div className="space-y-2">
      <h4 className="font-black text-foreground uppercase tracking-tighter">{title}</h4>
      <p className="text-sm text-muted-foreground leading-relaxed">{text}</p>
    </div>
  );
}
