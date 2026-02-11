'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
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
  Scale,
  Droplets,
  Wind,
  Apple,
  Heart,
  GraduationCap,
  Building2,
  Briefcase,
  ArrowUpCircle,
  Activity,
  UserCheck
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection, query, orderBy } from 'firebase/firestore';

export default function Home() {
  const firestore = useFirestore();

  const ideasQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return query(collection(firestore, 'ideas'), orderBy('createdAt', 'desc'));
  }, [firestore]);

  const { data: ideas, isLoading } = useCollection(ideasQuery);

  const totalSubmissions = ideas?.length || 0;
  const categoriesCount = new Set(ideas?.map(i => i.category)).size || 0;
  const verifiedSolutions = ideas?.filter(i => i.status === 'approved').length || 0;

  return (
    <div className="flex flex-col gap-12 sm:gap-24 pb-12 sm:pb-24 bg-grid-slate-200">
      {/* Hero Section */}
      <section className="relative pt-20 sm:pt-32 md:pt-40 pb-20 sm:pb-32 overflow-hidden bg-slate-950">
        <div className="absolute inset-0 -z-10 opacity-40">
          <Image
            src={PlaceHolderImages.find(img => img.id === 'hero-futuristic')?.imageUrl || ''}
            alt="Futuristic Infrastructure"
            fill
            className="object-cover"
            priority
            data-ai-hint="futuristic technology"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950/20 via-slate-950/80 to-slate-950" />
        </div>
        
        <div className="flex flex-col items-center text-center max-w-5xl mx-auto gap-6 sm:gap-10 px-4 relative z-10">
          <Badge variant="outline" className="px-4 sm:px-8 py-1 sm:py-2 border-primary/50 bg-primary/10 text-primary-foreground text-[8px] sm:text-xs font-black uppercase tracking-[0.2em] sm:tracking-[0.3em] animate-in fade-in slide-in-from-top-4 duration-1000">
            India Accountability Lab
          </Badge>
          <h1 className="text-4xl sm:text-6xl md:text-8xl lg:text-9xl font-black tracking-tighter text-white text-balance leading-[0.9] uppercase">
            Systems Over <br className="hidden sm:block" /><span className="text-primary italic">Symptoms</span>.
          </h1>
          <p className="text-base sm:text-xl md:text-2xl text-slate-400 text-balance max-w-3xl leading-relaxed font-medium tracking-tight px-2">
            The infrastructure for citizens to architect systemic reforms. 
            We transition from reactive outrage to proactive accountability through engineering and responsibility.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 mt-4 sm:mt-6 w-full px-4">
            <Button asChild size="lg" className="rounded-none w-full sm:w-auto px-12 h-14 sm:h-16 text-base sm:text-lg font-black uppercase tracking-widest shadow-2xl transition-all hover:-translate-y-1 bg-primary hover:bg-primary/90">
              <Link href="/submit">
                <Send className="mr-3 h-5 w-5 sm:h-6 sm:w-6" />
                Start Reform
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="rounded-none w-full sm:w-auto px-12 h-14 sm:h-16 text-base sm:text-lg font-black uppercase tracking-widest border-2 text-white border-white/20 bg-white/5 backdrop-blur-md transition-all hover:bg-white/10 hover:border-white/40">
              <Link href="/explore">
                <Search className="mr-3 h-5 w-5 sm:h-6 sm:w-6" />
                Explore Lab
              </Link>
            </Button>
          </div>
        </div>
        
        <div className="absolute bottom-0 left-0 right-0 h-24 sm:h-32 bg-gradient-to-t from-background to-transparent" />
      </section>

      {/* Real-time Lab Stats */}
      <section className="px-4 max-w-7xl mx-auto w-full -mt-12 sm:-mt-20 relative z-20">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-0 border bg-card/80 backdrop-blur-2xl shadow-2xl divide-y sm:divide-y-0 sm:divide-x overflow-hidden rounded-none border-primary/10">
          <StatItem label="Active Blueprints" value={isLoading ? '...' : totalSubmissions.toString()} />
          <StatItem label="System Domains" value={isLoading ? '...' : categoriesCount.toString()} />
          <StatItem label="Verified Reforms" value={isLoading ? '...' : verifiedSolutions.toString()} />
        </div>
      </section>

      {/* Necessity Widgets Section */}
      <section className="container px-4 space-y-10 sm:space-y-16 mx-auto">
        <div className="text-center space-y-4 px-2">
          <Badge variant="secondary" className="px-4 sm:px-6 py-1 font-black uppercase tracking-widest text-[9px] sm:text-[10px]">Systemic Necessities</Badge>
          <h2 className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tighter uppercase leading-[0.9]">The Necessities of <span className="text-primary">Human Life</span></h2>
          <p className="text-muted-foreground text-sm sm:text-lg max-w-2xl mx-auto leading-relaxed">We engineer systems to protect the absolute basics of survival and growth.</p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3 sm:gap-4">
          <NecessityWidget icon={Droplets} label="Water" status="Risk" />
          <NecessityWidget icon={Wind} label="Air" status="Monitor" />
          <NecessityWidget icon={Apple} label="Food" status="Chain" />
          <NecessityWidget icon={Heart} label="Health" status="Access" />
          <NecessityWidget icon={GraduationCap} label="Education" status="Reform" />
          <NecessityWidget icon={Briefcase} label="Economy" status="Growth" />
          <NecessityWidget icon={Building2} label="Urban" status="Transit" />
        </div>
      </section>

      {/* Hierarchy of Responsibility Section */}
      <section className="bg-slate-50 py-16 sm:py-24">
        <div className="container px-4 space-y-12 sm:space-y-20 mx-auto">
          <div className="max-w-3xl space-y-6 px-2">
            <Badge className="bg-primary/10 text-primary border-primary/20 font-black uppercase tracking-widest px-4 py-1">The Hierarchy of Progress</Badge>
            <h2 className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tighter uppercase leading-[0.9]">Responsibility <br className="hidden sm:block" /> must rise with <br className="hidden sm:block" /> <span className="text-primary italic">Quality of Life</span></h2>
            <p className="text-base sm:text-xl text-muted-foreground leading-relaxed font-medium">
              Human actions are shaped by unmet needs. When basic needs are met, the obligation to contribute increases. 
              Raising living standards without raising awareness accelerates decay.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 items-center">
            <div className="space-y-3 sm:space-y-4">
              <HierarchyLevel 
                level="01" 
                title="Self-Actualization" 
                desc="Alignment between values and action. Trust, clarity, and contribution become the default." 
                icon={UserCheck} 
                isHighlighted 
              />
              <HierarchyLevel 
                level="02" 
                title="Systemic Esteeem" 
                desc="Gaining status through collective problem-solving rather than domination." 
                icon={BarChart3} 
              />
              <HierarchyLevel 
                level="03" 
                title="Social Belonging" 
                desc="High-trust networks replacing identity-based conflict and zero-sum games." 
                icon={Activity} 
              />
              <HierarchyLevel 
                level="04" 
                title="Infrastructure Security" 
                desc="Ensuring basic needs (Air, Water, Safety) are automated and fair to reduce fear." 
                icon={ShieldCheck} 
              />
            </div>
            
            <div className="p-8 sm:p-12 bg-slate-950 text-slate-100 rounded-[2rem] sm:rounded-[3rem] space-y-8 sm:space-y-10 shadow-2xl relative overflow-hidden group">
               <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-110 transition-transform duration-700 pointer-events-none">
                 <ArrowUpCircle className="h-24 w-24 sm:h-40 sm:w-40" />
               </div>
               <div className="space-y-4 sm:space-y-6 relative z-10">
                 <h3 className="text-2xl sm:text-3xl font-black uppercase tracking-tighter leading-tight">Breaking the <br /> <span className="text-primary">Zero-Trust Game</span></h3>
                 <p className="text-slate-400 text-sm sm:text-lg leading-relaxed font-medium">
                   Power without restraint is exploitation. Wealth without accountability is extraction. 
                   We build systems for those who have climbed the ladder and carry the duty to keep it open for others.
                 </p>
               </div>
               <div className="flex flex-col gap-4 sm:gap-6 relative z-10">
                 <div className="flex items-center gap-3 sm:gap-4 text-[10px] sm:text-xs font-black uppercase tracking-widest text-primary">
                    <Zap className="h-4 w-4 shrink-0" />
                    Survival thinking → Contribution
                 </div>
                 <div className="flex items-center gap-3 sm:gap-4 text-[10px] sm:text-xs font-black uppercase tracking-widest text-primary">
                    <ShieldCheck className="h-4 w-4 shrink-0" />
                    Domination → Responsibility
                 </div>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Methodology Section */}
      <section className="container px-4 mx-auto">
        <div className="flex flex-col lg:flex-row gap-12 sm:gap-20 items-center">
          <div className="lg:w-1/2 space-y-6 sm:space-y-10">
            <div className="space-y-4">
              <h2 className="text-4xl sm:text-5xl font-black tracking-tighter uppercase leading-tight">The Engineering <br className="hidden sm:block" /> <span className="text-primary">Methodology</span></h2>
              <div className="h-1 sm:h-1.5 w-16 sm:w-24 bg-primary" />
            </div>
            <p className="text-base sm:text-xl text-muted-foreground leading-relaxed font-medium">
              We enforce a rigorous framework that demands deep thinking. 
              Submissions are not complaints; they are engineered blueprints for a high-trust society.
            </p>
            <div className="relative h-48 sm:h-80 w-full rounded-[1.5rem] sm:rounded-[2.5rem] overflow-hidden shadow-2xl group border-4 sm:border-8 border-muted">
              <Image 
                src={PlaceHolderImages.find(img => img.id === 'collective-consciousness')?.imageUrl || ''}
                alt="Collective Consciousness"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
                data-ai-hint="abstract connection"
              />
              <div className="absolute inset-0 bg-primary/10 group-hover:bg-transparent transition-colors" />
            </div>
            <Button variant="link" asChild className="p-0 h-auto text-primary text-base sm:text-lg font-black uppercase tracking-widest group">
              <Link href="/community-code" className="flex items-center">
                Review Our Code <ArrowRight className="ml-2 sm:ml-3 h-5 w-5 sm:h-6 sm:w-6 group-hover:translate-x-2 sm:group-hover:translate-x-3 transition-transform" />
              </Link>
            </Button>
          </div>
          <div className="lg:w-1/2 grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8 w-full">
            <MethodCard 
              step="01"
              title="Radical Definition"
              desc="Deconstruct systemic failure to its atomic root cause, bypassing emotional symptoms."
              icon={Target}
            />
            <MethodCard 
              step="02"
              title="Gap Analysis"
              desc="Identify where current bureaucratic or legal frameworks break down under stress."
              icon={ClipboardCheck}
            />
            <MethodCard 
              step="03"
              title="Systemic Design"
              desc="Architect incentive-aligned solutions for long-term institutional accountability."
              icon={BarChart3}
            />
            <MethodCard 
              step="04"
              title="Actionable Reform"
              desc="Produce validated, stakeholder-ready proposals for direct legislative implementation."
              icon={Gavel}
            />
          </div>
        </div>
      </section>

      {/* Philosophy Manifesto */}
      <section className="bg-primary text-primary-foreground relative overflow-hidden py-16 sm:py-32">
        <div className="absolute top-0 right-0 w-1/3 h-full -z-0 opacity-10 pointer-events-none">
           <Image 
            src={PlaceHolderImages.find(img => img.id === 'trust-infrastructure')?.imageUrl || ''}
            alt="Trust Infrastructure"
            fill
            className="object-cover"
            data-ai-hint="digital security"
          />
        </div>
        <div className="max-w-6xl mx-auto px-6 sm:px-8 relative z-10 space-y-12 sm:space-y-24">
          <div className="space-y-4 sm:space-y-6 text-center sm:text-left">
            <h2 className="text-3xl sm:text-5xl md:text-7xl font-black tracking-tighter uppercase leading-[0.9]">The Accountability <br className="hidden sm:block" /> <span className="opacity-40">Manifesto</span></h2>
            <p className="text-primary-foreground/70 text-xs sm:text-xl font-bold uppercase tracking-widest">Principles of Systemic Excellence</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 sm:gap-x-24 gap-y-12 sm:gap-y-20">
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
          
          <div className="pt-10 sm:pt-16 border-t border-primary-foreground/20 flex flex-col sm:flex-row items-center justify-between gap-8 sm:gap-12">
            <p className="text-primary-foreground/90 font-black text-xl sm:text-2xl uppercase tracking-tighter text-center sm:text-left">Ready to engineer the future?</p>
            <Button asChild variant="secondary" size="lg" className="rounded-none w-full sm:w-auto h-14 sm:h-16 px-12 font-black uppercase tracking-widest shadow-2xl hover:bg-white hover:text-primary transition-colors">
              <Link href="/submit">Submit Proposal</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}

function StatItem({ label, value }: { label: string, value: string }) {
  return (
    <div className="flex flex-col items-center sm:items-start p-8 sm:p-12 group hover:bg-muted/50 transition-colors">
      <span className="text-5xl sm:text-7xl font-black tracking-tighter text-primary mb-2 sm:mb-3 group-hover:scale-105 transition-transform origin-left">{value}</span>
      <span className="text-[9px] sm:text-xs font-black text-muted-foreground uppercase tracking-[0.2em] sm:tracking-[0.3em]">{label}</span>
    </div>
  );
}

function NecessityWidget({ icon: Icon, label, status }: { icon: any, label: string, status: string }) {
  return (
    <div className="bg-card border-2 border-primary/10 p-4 sm:p-6 rounded-2xl sm:rounded-3xl space-y-3 sm:space-y-4 hover:border-primary/40 transition-all group shadow-sm flex flex-col items-center sm:items-start text-center sm:text-left">
      <div className="h-8 w-8 sm:h-10 sm:w-10 bg-primary/10 rounded-lg sm:rounded-xl flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
        <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
      </div>
      <div className="space-y-0.5 sm:space-y-1">
        <p className="font-black text-[10px] sm:text-xs uppercase tracking-tighter">{label}</p>
        <p className="text-[8px] sm:text-[10px] font-bold text-muted-foreground uppercase tracking-widest">{status}</p>
      </div>
    </div>
  );
}

function HierarchyLevel({ level, title, desc, icon: Icon, isHighlighted }: { level: string, title: string, desc: string, icon: any, isHighlighted?: boolean }) {
  return (
    <div className={`p-6 sm:p-8 rounded-2xl sm:rounded-3xl border-2 transition-all flex gap-4 sm:gap-6 ${isHighlighted ? 'border-primary bg-primary/5 shadow-lg' : 'border-transparent hover:bg-slate-100'}`}>
      <span className="text-[10px] sm:text-xs font-black text-primary/40 uppercase tracking-widest mt-1 shrink-0">{level}</span>
      <div className="space-y-1 sm:space-y-2">
        <div className="flex items-center gap-2 sm:gap-3">
          <Icon className={`h-4 w-4 sm:h-5 sm:w-5 shrink-0 ${isHighlighted ? 'text-primary' : 'text-slate-400'}`} />
          <h4 className="font-black uppercase tracking-tighter text-base sm:text-lg">{title}</h4>
        </div>
        <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed font-medium">{desc}</p>
      </div>
    </div>
  );
}

function MethodCard({ step, title, desc, icon: Icon }: { step: string, title: string, desc: string, icon: any }) {
  return (
    <div className="bg-card border-l-4 border-primary p-8 sm:p-10 space-y-6 sm:space-y-8 shadow-sm hover:shadow-xl transition-all hover:-translate-y-1">
      <div className="flex items-center justify-between">
        <span className="text-[10px] sm:text-xs font-black text-primary tracking-[0.2em] sm:tracking-[0.3em] uppercase">{step}</span>
        <div className="h-10 w-10 sm:h-12 sm:w-12 bg-primary/5 flex items-center justify-center text-primary rounded-lg sm:rounded-xl">
          <Icon className="h-5 w-5 sm:h-6 sm:w-6" />
        </div>
      </div>
      <div className="space-y-3 sm:space-y-4">
        <h3 className="text-xl sm:text-2xl font-black leading-tight uppercase tracking-tighter">{title}</h3>
        <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed font-medium">{desc}</p>
      </div>
    </div>
  );
}

function ManifestoItem({ title, desc, icon: Icon }: { title: string, desc: string, icon: any }) {
  return (
    <div className="flex flex-col sm:flex-row gap-6 sm:gap-8 group text-center sm:text-left items-center sm:items-start">
      <div className="flex-shrink-0 h-16 w-16 sm:h-20 sm:w-20 bg-primary-foreground/5 border border-primary-foreground/10 flex items-center justify-center text-primary-foreground group-hover:bg-primary-foreground group-hover:text-primary transition-all duration-500 rounded-none">
        <Icon className="h-8 w-8 sm:h-10 sm:w-10" />
      </div>
      <div className="space-y-2 sm:space-y-4">
        <h3 className="text-xl sm:text-2xl font-black text-primary-foreground uppercase tracking-tighter">{title}</h3>
        <p className="text-primary-foreground/60 leading-relaxed font-medium text-base sm:text-lg">{desc}</p>
      </div>
    </div>
  );
}
