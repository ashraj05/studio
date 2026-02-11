
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { 
  Send, 
  Search, 
  ShieldCheck, 
  Zap, 
  Lightbulb, 
  Target, 
  ArrowRight,
  ClipboardCheck,
  BarChart3,
  Gavel,
  Scale
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { getIdeas } from '@/app/actions/ideas';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default async function Home() {
  const ideas = await getIdeas();
  const totalSubmissions = ideas.length;
  const verifiedSolutions = ideas.filter(i => i.status === 'approved').length;
  const categoriesCount = new Set(ideas.map(i => i.category)).size;

  return (
    <div className="flex flex-col gap-24 pb-20 bg-grid-slate-200">
      {/* Hero Section - High Impact & Serious */}
      <section className="relative pt-16 md:pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 -z-10 opacity-30">
          <Image
            src={PlaceHolderImages.find(img => img.id === 'hero-bg')?.imageUrl || ''}
            alt="Systems Architecture"
            fill
            className="object-cover"
            priority
            data-ai-hint="architecture blueprint"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/90 via-background/60 to-background" />
        </div>
        
        <div className="flex flex-col items-center text-center max-w-5xl mx-auto gap-8 px-4">
          <Badge variant="outline" className="px-6 py-2 border-primary/40 bg-primary/5 text-primary font-bold uppercase tracking-widest animate-in fade-in slide-in-from-top-4 duration-700">
            Systems Engineering for India
          </Badge>
          <h1 className="text-6xl md:text-8xl font-black tracking-tighter text-foreground text-balance leading-[0.9]">
            The Infrastructure of <span className="text-primary">Trust</span>.
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground text-balance max-w-3xl leading-relaxed font-medium">
            India Accountability Lab provides the structure for citizens to architect systemic reforms. 
            We transition from reactive outrage to proactive accountability.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-6 mt-6">
            <Button asChild size="lg" className="rounded-none px-10 h-14 text-lg font-bold shadow-2xl transition-all hover:-translate-y-1">
              <Link href="/submit">
                <Send className="mr-2 h-6 w-6" />
                Submit a Proposal
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="rounded-none px-10 h-14 text-lg font-bold border-2 bg-background/50 backdrop-blur-sm transition-all hover:bg-muted">
              <Link href="/explore">
                <Search className="mr-2 h-6 w-6" />
                Explore Solutions
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Real-time Stats Section */}
      <section className="px-4 max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-0 border-y border-primary/10 bg-card shadow-xl divide-y md:divide-y-0 md:divide-x divide-primary/10 overflow-hidden">
          <StatItem label="Proposals Submitted" value={totalSubmissions.toString()} />
          <StatItem label="Active Focus Domains" value={categoriesCount.toString()} />
          <StatItem label="Verified Reform Paths" value={verifiedSolutions.toString()} />
        </div>
      </section>

      {/* The Methodology - Visualized Action */}
      <section className="container px-4">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          <div className="lg:w-1/2 space-y-8">
            <h2 className="text-4xl font-black tracking-tight border-l-8 border-primary pl-6">The Methodology</h2>
            <p className="text-xl text-muted-foreground leading-relaxed">
              We enforce a rigorous framework that demands deep thinking. 
              Submissions are not complaints; they are engineered blueprints for a high-trust society.
            </p>
            <div className="relative h-64 w-full rounded-2xl overflow-hidden shadow-2xl group">
              <Image 
                src={PlaceHolderImages.find(img => img.id === 'civic-reform')?.imageUrl || ''}
                alt="Civic Reform"
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                data-ai-hint="modern government"
              />
              <div className="absolute inset-0 bg-primary/20 group-hover:bg-primary/10 transition-colors" />
            </div>
            <div className="pt-4">
              <Button variant="link" className="p-0 h-auto text-primary text-lg font-black group">
                Review our Framework <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-2 transition-transform" />
              </Button>
            </div>
          </div>
          <div className="lg:w-1/2 grid grid-cols-1 sm:grid-cols-2 gap-8">
            <MethodCard 
              step="01"
              title="Radical Problem Definition"
              desc="Deconstruct systemic failure to its atomic root cause, bypassing symptoms."
              icon={Target}
            />
            <MethodCard 
              step="02"
              title="Gap Analysis"
              desc="Identify where current bureaucratic or legal frameworks break down."
              icon={ClipboardCheck}
            />
            <MethodCard 
              step="03"
              title="Systemic Design"
              desc="Architect incentive-aligned solutions for long-term accountability."
              icon={BarChart3}
            />
            <MethodCard 
              step="04"
              title="Actionable Reform"
              desc="Produce validated, stakeholder-ready proposals for direct implementation."
              icon={Gavel}
            />
          </div>
        </div>
      </section>

      {/* Philosophy Manifesto - High Contrast Serious */}
      <section className="bg-primary text-primary-foreground relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full -z-0 opacity-10">
           <Image 
            src={PlaceHolderImages.find(img => img.id === 'trust-infrastructure')?.imageUrl || ''}
            alt="Trust Infrastructure"
            fill
            className="object-cover"
            data-ai-hint="digital security"
          />
        </div>
        <div className="max-w-6xl mx-auto py-24 px-8 relative z-10 space-y-20">
          <div className="space-y-6">
            <h2 className="text-4xl md:text-6xl font-black tracking-tighter uppercase">The India Accountability Manifesto</h2>
            <div className="h-2 w-32 bg-primary-foreground" />
            <p className="text-primary-foreground/70 text-xl font-medium">Principles that define the Lab's pursuit of systemic excellence.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-20 gap-y-16">
            <ManifestoItem 
              title="High-Trust Infrastructure" 
              desc="Transparency is a design requirement. We engineer systems that make reliability the default outcome."
              icon={ShieldCheck}
            />
            <ManifestoItem 
              title="Accountability > Outrage" 
              desc="Noise is cheap; solutions are valuable. We prioritize the architect over the agitator."
              icon={Scale}
            />
            <ManifestoItem 
              title="Clarity > Ideology" 
              desc="Problems are technical and behavioral. Our solutions are post-partisan and data-driven."
              icon={Lightbulb}
            />
            <ManifestoItem 
              title="Responsible Innovation" 
              desc="Accountability begins with the proposer. We own the second-order effects of our designs."
              icon={Zap}
            />
          </div>
          
          <div className="pt-12 border-t border-primary-foreground/20 flex flex-col sm:flex-row items-center justify-between gap-8">
            <p className="text-primary-foreground/80 font-bold text-xl">Ready to engineer a high-trust future?</p>
            <Button asChild variant="secondary" size="lg" className="rounded-none h-14 px-10 font-black uppercase tracking-tighter shadow-xl">
              <Link href="/submit">Start Your Proposal</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Focus Domains */}
      <section className="px-4 container max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-end justify-between mb-12 gap-6">
          <div className="space-y-3">
            <h2 className="text-4xl font-black tracking-tight uppercase">Focus Domains</h2>
            <p className="text-xl text-muted-foreground border-l-4 border-primary/30 pl-4">Solving at the root cause level across critical national infrastructures.</p>
          </div>
          <Button variant="outline" asChild className="h-12 px-6 font-bold border-2">
            <Link href="/explore" className="flex items-center gap-2">View all 23 categories <ArrowRight className="h-5 w-5" /></Link>
          </Button>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            'Policy Design', 'Governance', 'Education', 'Public Health', 
            'Urban Systems', 'Environment', 'Economy', 'Civic Sense'
          ].map((cat) => (
            <Link 
              key={cat} 
              href={`/explore?q=${cat}`}
              className="group p-8 border bg-card hover:bg-primary transition-all duration-300 relative overflow-hidden"
            >
              <div className="absolute -right-4 -bottom-4 opacity-5 group-hover:opacity-10 transition-opacity">
                <BarChart3 className="h-24 w-24 text-foreground" />
              </div>
              <div className="relative z-10 space-y-4">
                <div className="h-12 w-12 bg-muted group-hover:bg-primary-foreground/10 flex items-center justify-center transition-colors">
                  <BarChart3 className="h-6 w-6 text-muted-foreground group-hover:text-primary-foreground" />
                </div>
                <span className="font-black text-xl group-hover:text-primary-foreground block uppercase tracking-tighter">{cat}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

function StatItem({ label, value }: { label: string, value: string }) {
  return (
    <div className="flex flex-col items-center md:items-start p-10 group hover:bg-muted/30 transition-colors">
      <span className="text-7xl font-black tracking-tighter text-primary mb-2 group-hover:scale-105 transition-transform origin-left">{value}</span>
      <span className="text-sm font-bold text-muted-foreground uppercase tracking-[0.2em]">{label}</span>
    </div>
  );
}

function MethodCard({ step, title, desc, icon: Icon }: { step: string, title: string, desc: string, icon: any }) {
  return (
    <div className="bg-card border-l-4 border-primary p-8 space-y-6 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between">
        <span className="text-sm font-black text-primary tracking-widest uppercase">{step}</span>
        <div className="h-10 w-10 bg-primary/5 flex items-center justify-center text-primary">
          <Icon className="h-5 w-5" />
        </div>
      </div>
      <div className="space-y-3">
        <h3 className="text-xl font-black leading-tight uppercase tracking-tight">{title}</h3>
        <p className="text-sm text-muted-foreground leading-relaxed font-medium">{desc}</p>
      </div>
    </div>
  );
}

function ManifestoItem({ title, desc, icon: Icon }: { title: string, desc: string, icon: any }) {
  return (
    <div className="flex gap-8 group">
      <div className="flex-shrink-0 h-16 w-16 bg-primary-foreground/5 border border-primary-foreground/10 flex items-center justify-center text-primary-foreground group-hover:bg-primary-foreground group-hover:text-primary transition-all duration-300">
        <Icon className="h-8 w-8" />
      </div>
      <div className="space-y-3">
        <h3 className="text-2xl font-black text-primary-foreground uppercase tracking-tight">{title}</h3>
        <p className="text-primary-foreground/60 leading-relaxed font-medium">{desc}</p>
      </div>
    </div>
  );
}
