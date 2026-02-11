
'use client';

import { ShieldCheck, Target, Brain, Scale, Lightbulb, Zap, MessageSquare, Clock } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

export default function CommunityCodePage() {
  return (
    <div className="max-w-4xl mx-auto py-12 px-4 space-y-16">
      <div className="space-y-4 text-center">
        <Badge variant="outline" className="px-6 py-1.5 border-primary/30 text-primary font-bold uppercase tracking-widest">The Covenant</Badge>
        <h1 className="text-4xl md:text-5xl font-black tracking-tighter uppercase">Community Code</h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto font-medium">
          India Accountability Lab exists to improve the quality of life in our society through clear thinking, 
          accountability, and responsible problem-solving.
        </p>
      </div>

      <div className="p-8 bg-primary/5 border border-dashed border-primary/20 rounded-[2.5rem] text-center">
        <p className="text-sm font-bold text-primary uppercase tracking-widest leading-relaxed">
          This is not a space for outrage, ideology, or validation-seeking. <br/>
          It is a space for people who are willing to think deeply and act responsibly.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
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

      <div className="pt-16 border-t text-center space-y-6">
        <h3 className="text-2xl font-black uppercase tracking-tighter">A Final Note</h3>
        <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
          This platform is an experiment in high-trust civic thinking. 
          If you are here to complain, this may not be the right place. 
          If you are here to observe, think, and contribute, you are welcome.
        </p>
      </div>
    </div>
  );
}

function CodeSection({ icon: Icon, title, description }: { icon: any, title: string, description: string }) {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
          <Icon className="h-5 w-5" />
        </div>
        <h4 className="font-black text-lg uppercase tracking-tight">{title}</h4>
      </div>
      <p className="text-sm text-muted-foreground leading-relaxed font-medium">
        {description}
      </p>
    </div>
  );
}
