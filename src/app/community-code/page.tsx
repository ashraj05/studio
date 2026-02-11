'use client';

import { ShieldCheck, Target, Brain, Scale, Lightbulb, Zap, MessageSquare, Clock, ArrowUpCircle, Compass } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';

export default function CommunityCodePage() {
  return (
    <div className="max-w-4xl mx-auto py-8 sm:py-12 px-4 space-y-12 sm:space-y-20">
      {/* Header */}
      <div className="space-y-4 text-center">
        <Badge variant="outline" className="px-4 sm:px-6 py-1 sm:py-1.5 border-primary/30 text-primary font-bold uppercase tracking-widest text-[9px] sm:text-[10px]">The Covenant</Badge>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tighter uppercase leading-none">Community Code</h1>
        <p className="text-base sm:text-xl text-muted-foreground max-w-2xl mx-auto font-medium leading-relaxed">
          India Accountability Lab exists to improve the quality of life in our society through clear thinking, 
          accountability, and responsible problem-solving.
        </p>
      </div>

      <div className="p-6 sm:p-8 bg-primary/5 border border-dashed border-primary/20 rounded-[1.5rem] sm:rounded-[2.5rem] text-center">
        <p className="text-[10px] sm:text-sm font-bold text-primary uppercase tracking-widest leading-relaxed">
          This is not a space for outrage, ideology, or validation-seeking. <br className="hidden sm:block" />
          It is a space for people who are willing to think deeply and act responsibly.
        </p>
      </div>

      {/* Main Principles */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-12">
        <CodeSection 
          icon={Target}
          title="Clarity Over Noise"
          description="Frame problems precisely. If a problem cannot be stated clearly, it cannot be solved responsibly. Avoid vague blame and emotionally loaded language. Focus on causes, not symptoms."
        />
        <CodeSection 
          icon={Brain}
          title="Systems Over Individuals"
          description="We critique systems, incentives, and structures — not individuals or groups. No personal attacks, naming and shaming, or targeting communities."
        />
        <CodeSection 
          icon={Zap}
          title="Responsibility Before Opinion"
          description="Opinions are easy. Responsibility is rare. Before submitting, ask: What assumptions am I making? Who is affected unintentionally? What could fail?"
        />
        <CodeSection 
          icon={Scale}
          title="No Ideological Warfare"
          description="This platform does not belong to any political party or belief system. No left vs right, no religious superiority. Better systems come from better thinking."
        />
        <CodeSection 
          icon={ShieldCheck}
          title="Contribution Over Consumption"
          description="This is not a feed. It is a workspace. Read before you write. Improve existing ideas. Silence is acceptable; thoughtless contribution is not."
        />
        <CodeSection 
          icon={MessageSquare}
          title="Respectful Disagreement"
          description="Challenge ideas, not intent. Ask better questions instead of winning arguments. Progress requires intellectual humility."
        />
        <CodeSection 
          icon={Clock}
          title="Long-Term Thinking"
          description="We prioritize sustainability over shortcuts and quality of life over vanity metrics. If an idea only optimizes for short-term wins, it needs rethinking."
        />
        <CodeSection 
          icon={Lightbulb}
          title="Moderation & Curation"
          description="Content violating these principles may be removed. Ideas may be refined or summarized to protect the quality of discourse. Curation is a responsibility, not censorship."
        />
      </div>

      <Separator className="bg-primary/10" />

      {/* Addendum Section */}
      <section className="space-y-8 sm:space-y-12 pb-12 sm:pb-20">
        <div className="space-y-4 text-center sm:text-left">
          <Badge className="bg-primary/10 text-primary border-primary/20 hover:bg-primary/20 transition-colors uppercase tracking-widest font-black text-[9px] sm:text-[10px]">Philosophical Addendum</Badge>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tighter uppercase leading-none">Human Needs, Power, and Responsibility</h2>
        </div>

        <div className="prose prose-slate max-w-none text-muted-foreground space-y-8 sm:space-y-10">
          <div className="space-y-6">
            <p className="text-base sm:text-lg leading-relaxed italic border-l-4 border-primary/20 pl-4 sm:pl-6">
              India Accountability Lab recognizes a fundamental truth of human behavior articulated by Abraham Maslow: 
              <strong> Human actions are deeply shaped by unmet needs.</strong>
            </p>
            
            <p className="font-bold text-sm sm:text-base uppercase tracking-tight text-foreground/80">Maslow’s hierarchy reminds us that:</p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 list-none p-0 text-[10px] sm:text-xs font-bold uppercase tracking-widest text-foreground/70">
              <li className="flex items-center gap-3 bg-muted/30 p-3 sm:p-4 rounded-xl border">Survival needs drive fear</li>
              <li className="flex items-center gap-3 bg-muted/30 p-3 sm:p-4 rounded-xl border">Insecurity drives hoarding</li>
              <li className="flex items-center gap-3 bg-muted/30 p-3 sm:p-4 rounded-xl border">Unmet belonging drives conflict</li>
              <li className="flex items-center gap-3 bg-muted/30 p-3 sm:p-4 rounded-xl border">Unmet esteem drives domination</li>
            </ul>
            <p className="text-base sm:text-lg leading-relaxed">Many social failures are not moral failures — they are design failures of human need fulfillment.</p>
          </div>

          <div className="bg-slate-950 text-slate-100 p-6 sm:p-12 rounded-[1.5rem] sm:rounded-[2.5rem] space-y-6 sm:space-y-8 shadow-2xl overflow-hidden relative">
            <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
              <ArrowUpCircle className="h-32 w-32 sm:h-48 sm:w-48" />
            </div>
            <h3 className="text-xl sm:text-2xl font-black tracking-tighter uppercase flex items-center gap-3 relative z-10">
              <ArrowUpCircle className="text-primary h-5 w-5 sm:h-6 sm:w-6" />
              From Survival to Self-Actualization
            </h3>
            <p className="text-slate-400 text-sm sm:text-base leading-relaxed relative z-10">Once basic needs are met, responsibility must rise. We encourage a shift from:</p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 text-center relative z-10">
              <div className="p-4 sm:p-6 border border-white/10 rounded-xl sm:rounded-2xl bg-white/5">
                <span className="block text-[8px] sm:text-[10px] uppercase tracking-widest opacity-50 mb-1 sm:mb-2 text-primary">Survival →</span>
                <span className="text-lg sm:text-xl font-black uppercase tracking-tight">Contribution</span>
              </div>
              <div className="p-4 sm:p-6 border border-white/10 rounded-xl sm:rounded-2xl bg-white/5">
                <span className="block text-[8px] sm:text-[10px] uppercase tracking-widest opacity-50 mb-1 sm:mb-2 text-primary">Consumption →</span>
                <span className="text-lg sm:text-xl font-black uppercase tracking-tight">Creation</span>
              </div>
              <div className="p-4 sm:p-6 border border-white/10 rounded-xl sm:rounded-2xl bg-white/5">
                <span className="block text-[8px] sm:text-[10px] uppercase tracking-widest opacity-50 mb-1 sm:mb-2 text-primary">Domination →</span>
                <span className="text-lg sm:text-xl font-black uppercase tracking-tight">Responsibility</span>
              </div>
            </div>
          </div>

          <div className="space-y-4 sm:space-y-6">
            <h3 className="text-xl sm:text-2xl font-black tracking-tighter uppercase text-foreground">Power as Obligation</h3>
            <p className="text-base sm:text-lg leading-relaxed">
              When individuals or institutions gain wealth, power, influence, or status, they carry a 
              <strong> higher obligation</strong> — not a license to exploit. True progress occurs when those who have 
              climbed the ladder do not pull it up behind them, do not manipulate those below, and do not 
              turn abundance into entitlement.
            </p>
          </div>

          <div className="space-y-4 sm:space-y-6">
            <h3 className="text-xl sm:text-2xl font-black tracking-tighter uppercase text-foreground">The Consciousness Gap</h3>
            <p className="text-base sm:text-lg leading-relaxed">
              A society where quality of life improves without a rise in consciousness inevitably collapses into greed, 
              lust, extraction, and zero-trust games. Raising living standards without raising awareness only accelerates decay.
            </p>
            <div className="p-6 sm:p-8 bg-primary/10 border-2 border-primary/20 rounded-2xl sm:rounded-3xl space-y-3 sm:space-y-4">
              <div className="flex items-center gap-3 text-primary">
                <Compass className="h-5 w-5 sm:h-6 sm:w-6" />
                <span className="font-black uppercase tracking-tighter text-base sm:text-lg leading-none">Self-Actualization as Civic Responsibility</span>
              </div>
              <p className="text-xs sm:text-sm font-medium leading-relaxed">
                Self-actualization means alignment between inner values and outer action, clarity over compulsion, 
                contribution over accumulation, and trust over zero-sum thinking.
              </p>
            </div>
          </div>

          <div className="pt-8 sm:pt-10 border-t space-y-4 sm:space-y-6">
             <div className="flex items-center gap-3">
               <ShieldCheck className="text-primary h-5 w-5 sm:h-6 sm:w-6" />
               <h3 className="text-lg sm:text-xl font-black tracking-tighter uppercase text-foreground">Integration with AntarOS</h3>
             </div>
             <p className="text-base sm:text-lg italic leading-relaxed">
               This principle is deeply aligned with the ethos of <strong>AntarOS</strong> — to live with inner alignment, 
               observe one’s impulses, and consciously raise human awareness as circumstances change.
             </p>
             <div className="bg-muted p-4 sm:p-6 rounded-xl sm:rounded-2xl text-center font-black uppercase tracking-[0.1em] sm:tracking-[0.2em] text-primary/80 text-[10px] sm:text-sm leading-relaxed">
               Accountability without awareness becomes oppression.<br className="hidden sm:block" />
               Awareness without accountability becomes abstraction.<br className="hidden sm:block" />
               We insist on both.
             </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function CodeSection({ icon: Icon, title, description }: { icon: any, title: string, description: string }) {
  return (
    <div className="space-y-3 sm:space-y-4">
      <div className="flex items-center gap-3">
        <div className="h-8 w-8 sm:h-10 sm:w-10 rounded-lg sm:rounded-xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
          <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
        </div>
        <h4 className="font-black text-base sm:text-lg uppercase tracking-tight">{title}</h4>
      </div>
      <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed font-medium">
        {description}
      </p>
    </div>
  );
}
