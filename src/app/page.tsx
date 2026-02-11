import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { 
  Send, 
  Search, 
  ShieldCheck, 
  Zap, 
  Users, 
  Lightbulb, 
  Target, 
  ArrowRight,
  ClipboardCheck,
  BarChart3,
  Gavel,
  Scale
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';

export default function Home() {
  return (
    <div className="flex flex-col gap-24 pb-20">
      {/* Hero Section - High Impact & Serious */}
      <section className="relative pt-16 md:pt-24 pb-12 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10 opacity-5">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--primary)_0%,_transparent_70%)]" />
        </div>
        
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto gap-8 px-4">
          <Badge variant="outline" className="px-4 py-1.5 border-primary/30 bg-primary/5 text-primary-foreground/80 animate-in fade-in slide-in-from-bottom-2 duration-700">
            Systems Over Symptoms
          </Badge>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-foreground text-balance leading-[1.1]">
            Engineering a High-Trust <span className="text-primary italic">Accountability</span> Infrastructure.
          </h1>
          <p className="text-xl text-muted-foreground text-balance max-w-2xl leading-relaxed">
            India Accountability Lab is the platform for citizens to move beyond outrage. 
            We facilitate structured analysis, policy innovation, and systemic reform for a better India.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 mt-4">
            <Button asChild size="lg" className="rounded-full px-8 h-12 text-base font-semibold shadow-lg shadow-primary/20 hover:shadow-primary/40 transition-all">
              <Link href="/submit">
                <Send className="mr-2 h-5 w-5" />
                Submit a Proposal
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="rounded-full px-8 h-12 text-base font-semibold bg-background">
              <Link href="/explore">
                <Search className="mr-2 h-5 w-5" />
                Explore Solutions
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Impact Stats Placeholder - Establishing Credibility */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-8 px-4 max-w-6xl mx-auto w-full">
        <StatItem label="Active Areas" value="23" />
        <StatItem label="Proposals Submitted" value="1.2k+" />
        <StatItem label="Verified Solutions" value="84" />
        <StatItem label="Citizen Contributors" value="5k+" />
      </section>

      {/* The Methodology - Show Action/Seriousness */}
      <section className="container px-4">
        <div className="flex flex-col md:flex-row gap-12 items-start">
          <div className="md:w-1/3 space-y-6 sticky top-24">
            <h2 className="text-3xl font-bold tracking-tight">Our Methodology</h2>
            <p className="text-muted-foreground leading-relaxed">
              We don't just host complaints. We enforce a rigorous structure that demands 
              deep thinking and actionable outcomes.
            </p>
            <div className="pt-4">
              <Button variant="link" className="p-0 h-auto text-primary font-bold group">
                Read our whitepaper <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          </div>
          <div className="md:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <MethodCard 
              step="01"
              title="Radical Problem Definition"
              desc="Identify the root cause of systemic failure, not just the visible symptoms."
              icon={Target}
            />
            <MethodCard 
              step="02"
              title="Systemic Gap Analysis"
              desc="Analyze existing laws, bureaucracy, and cultural patterns to find the breakage."
              icon={ClipboardCheck}
            />
            <MethodCard 
              step="03"
              title="Policy & Product Design"
              desc="Architect solutions that align incentives for long-term accountability."
              icon={BarChart3}
            />
            <MethodCard 
              step="04"
              title="Actionable Reform"
              desc="Deliver validated proposals to relevant stakeholders for implementation."
              icon={Gavel}
            />
          </div>
        </div>
      </section>

      {/* Core Philosophy Manifesto */}
      <section className="bg-foreground text-background rounded-[2.5rem] p-10 md:p-20 mx-4">
        <div className="max-w-4xl mx-auto space-y-16">
          <div className="space-y-4">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight">The India Accountability Manifesto</h2>
            <p className="text-muted-background/60 text-lg">Five principles that guide our pursuit of excellence.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-16">
            <ManifestoItem 
              title="High-Trust Society" 
              desc="Fostering transparency and reliability in every public interaction to reduce the 'trust deficit' in Indian systems."
              icon={ShieldCheck}
            />
            <ManifestoItem 
              title="Accountability over Outrage" 
              desc="Constructive analysis beats performative anger. We value the person who proposes a solution over the one who shouts loudest."
              icon={Scale}
            />
            <ManifestoItem 
              title="Clarity over Ideology" 
              desc="Solutions are rooted in data, engineering, and human behavior. We are post-partisan and outcome-focused."
              icon={Lightbulb}
            />
            <ManifestoItem 
              title="Innovation through Responsibility" 
              desc="Designers of systems must own the second-order effects of their creations. Responsibility is non-negotiable."
              icon={Zap}
            />
          </div>
          
          <div className="pt-8 border-t border-background/10 flex flex-col sm:flex-row items-center justify-between gap-6">
            <p className="text-background/50 font-medium">Ready to contribute to the nation's high-trust future?</p>
            <Button asChild variant="secondary" size="lg" className="rounded-full">
              <Link href="/submit">Start Your Proposal</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Featured Categories */}
      <section className="px-4 container max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-end justify-between mb-10 gap-4">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tight">Focus Domains</h2>
            <p className="text-muted-foreground">Solving at the root cause level across critical national infrastructures.</p>
          </div>
          <Button variant="ghost" asChild className="text-primary hover:bg-primary/5">
            <Link href="/explore">View all 23 categories <ArrowRight className="ml-2 h-4 w-4" /></Link>
          </Button>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            'Policy Design', 'Governance', 'Education', 'Public Health', 
            'Urban Systems', 'Environment', 'Economy', 'Civic Sense'
          ].map((cat) => (
            <Link 
              key={cat} 
              href={`/explore?q=${cat}`}
              className="p-6 rounded-2xl border bg-card hover:border-primary/50 hover:bg-primary/5 transition-all group flex flex-col gap-4"
            >
              <div className="h-10 w-10 rounded-xl bg-muted group-hover:bg-primary/10 flex items-center justify-center transition-colors">
                <BarChart3 className="h-5 w-5 text-muted-foreground group-hover:text-primary" />
              </div>
              <span className="font-bold text-lg">{cat}</span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

function StatItem({ label, value }: { label: string, value: string }) {
  return (
    <div className="flex flex-col items-center md:items-start p-6 border-l border-primary/20">
      <span className="text-4xl font-bold tracking-tighter text-foreground mb-1">{value}</span>
      <span className="text-sm font-medium text-muted-foreground uppercase tracking-wider">{label}</span>
    </div>
  );
}

function MethodCard({ step, title, desc, icon: Icon }: { step: string, title: string, desc: string, icon: any }) {
  return (
    <Card className="border-none shadow-none bg-muted/30 p-8 hover:bg-muted/50 transition-colors">
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-primary tracking-widest">{step}</span>
          <Icon className="h-6 w-6 text-primary/60" />
        </div>
        <div className="space-y-2">
          <h3 className="text-xl font-bold leading-tight">{title}</h3>
          <p className="text-sm text-muted-foreground leading-relaxed">{desc}</p>
        </div>
      </div>
    </Card>
  );
}

function ManifestoItem({ title, desc, icon: Icon }: { title: string, desc: string, icon: any }) {
  return (
    <div className="flex gap-6">
      <div className="flex-shrink-0 h-12 w-12 rounded-2xl bg-background/5 border border-background/10 flex items-center justify-center text-primary">
        <Icon className="h-6 w-6" />
      </div>
      <div className="space-y-2">
        <h3 className="text-xl font-bold text-background">{title}</h3>
        <p className="text-background/60 leading-relaxed text-sm">{desc}</p>
      </div>
    </div>
  );
}
