'use client';

import { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  ChevronLeft, 
  Share2, 
  ThumbsUp, 
  CheckCircle2, 
  Target, 
  Eye, 
  ShieldCheck, 
  MessageSquareOff,
  Twitter,
  Linkedin,
  User as UserIcon
} from 'lucide-react';
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from '@/components/ui/dropdown-menu';
import { useToast } from '@/hooks/use-toast';
import { useFirestore, useDoc, useMemoFirebase } from '@/firebase';
import { doc, updateDoc, increment } from 'firebase/firestore';

export default function IdeaDetailPage() {
  const { id } = useParams();
  const router = useRouter();
  const { toast } = useToast();
  const firestore = useFirestore();

  const docRef = useMemoFirebase(() => {
    if (!firestore || typeof id !== 'string') return null;
    return doc(firestore, 'ideas', id);
  }, [firestore, id]);

  const { data: idea, isLoading } = useDoc(docRef);
  const [isMarkingClear, setIsMarkingClear] = useState(false);

  async function handleMarkClear() {
    if (!idea || !docRef) return;
    setIsMarkingClear(true);
    
    try {
      await updateDoc(docRef, {
        clearCount: increment(1)
      });
      toast({
        title: "Validation Success",
        description: "You have verified the structural clarity of this proposal.",
      });
    } catch (e) {
      toast({
        title: "Error",
        description: "Could not update validation count.",
        variant: "destructive"
      });
    } finally {
      setIsMarkingClear(false);
    }
  }

  function handleShare(platform: string) {
    const url = typeof window !== 'undefined' ? window.location.href : '';
    const text = `Check out this accountability proposal for ${idea?.category}: ${idea?.desiredOutcome}`;
    
    if (platform === 'twitter') {
      window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`, '_blank');
    } else if (platform === 'linkedin') {
      window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`, '_blank');
    } else if (platform === 'whatsapp') {
      window.open(`https://wa.me/?text=${encodeURIComponent(text + ' ' + url)}`, '_blank');
    }
  }

  if (isLoading) {
    return (
      <div className="max-w-4xl mx-auto py-24 sm:py-32 text-center space-y-4 px-4">
        <div className="h-10 w-10 sm:h-12 sm:w-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto" />
        <p className="text-muted-foreground text-xs sm:text-sm font-black uppercase tracking-widest">Retrieving Systems Data...</p>
      </div>
    );
  }

  if (!idea) {
    return (
      <div className="max-w-4xl mx-auto py-24 sm:py-32 text-center space-y-6 px-4">
        <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tighter">Blueprint Not Found</h2>
        <p className="text-muted-foreground text-sm">The requested document does not exist in our repository.</p>
        <Button onClick={() => router.push('/explore')} variant="outline" className="font-bold border-2">
          Return to Explorer
        </Button>
      </div>
    );
  }

  const dateStr = idea.createdAt?.seconds 
    ? new Date(idea.createdAt.seconds * 1000).toLocaleDateString()
    : 'Recently';

  return (
    <div className="max-w-5xl mx-auto py-8 sm:py-12 px-4 space-y-10 sm:space-y-16">
      <Button variant="ghost" onClick={() => router.back()} className="group font-black uppercase tracking-widest text-[9px] sm:text-[10px] h-auto p-0 hover:bg-transparent">
        <ChevronLeft className="mr-1.5 sm:mr-2 h-3.5 w-3.5 sm:h-4 sm:w-4 group-hover:-translate-x-1 transition-transform" />
        Back to Knowledge Base
      </Button>

      <div className="space-y-10 sm:space-y-12">
        {/* Header */}
        <header className="space-y-6 sm:space-y-8">
          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            <Badge variant="outline" className="text-[8px] sm:text-[10px] font-black uppercase tracking-widest px-3 sm:px-4 py-1 sm:py-1.5 bg-primary/5 text-primary border-primary/20">
              {idea.category}
            </Badge>
            {(idea.natureOfIdea || []).map((n: string) => (
              <Badge key={n} variant="secondary" className="text-[8px] sm:text-[10px] font-bold uppercase tracking-widest px-3 sm:px-4 py-1 sm:py-1.5">
                {n}
              </Badge>
            ))}
          </div>
          
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tighter text-balance leading-[0.95] sm:leading-[0.9] uppercase">
            {idea.desiredOutcome}
          </h1>

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 sm:gap-8 py-6 sm:py-8 border-y border-dashed">
            <div className="flex items-center gap-3 sm:gap-4">
              <div className="h-12 w-12 sm:h-14 sm:w-14 rounded-xl sm:rounded-[1.2rem] bg-muted flex items-center justify-center border shadow-inner shrink-0">
                <UserIcon className="h-5 w-5 sm:h-6 sm:w-6 text-muted-foreground" />
              </div>
              <div className="space-y-0.5">
                <p className="text-base sm:text-lg font-black uppercase tracking-tighter leading-tight">{idea.contributorName || 'Anonymous Citizen'}</p>
                <p className="text-[9px] sm:text-[10px] text-muted-foreground font-bold uppercase tracking-widest">
                  {idea.backgroundField} • {dateStr}
                </p>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 sm:gap-3">
              <Button 
                variant="outline" 
                onClick={handleMarkClear} 
                disabled={isMarkingClear}
                className="gap-2 sm:gap-3 rounded-xl sm:rounded-2xl border-2 px-4 sm:px-6 h-11 sm:h-12 font-black uppercase tracking-widest text-[9px] sm:text-[10px] hover:bg-primary hover:text-primary-foreground transition-all w-full sm:w-auto"
              >
                <ThumbsUp className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                Validate Clarity ({idea.clearCount || 0})
              </Button>
              
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" className="gap-2 sm:gap-3 rounded-xl sm:rounded-2xl border-2 px-4 sm:px-6 h-11 sm:h-12 font-black uppercase tracking-widest text-[9px] sm:text-[10px] w-full sm:w-auto">
                    <Share2 className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                    Distribute
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="rounded-xl border-2 shadow-xl p-1">
                  <DropdownMenuItem onClick={() => handleShare('twitter')} className="font-bold uppercase tracking-widest text-[9px] py-2.5 sm:py-3 cursor-pointer">
                    <Twitter className="h-4 w-4 mr-2" /> X / Twitter
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => handleShare('linkedin')} className="font-bold uppercase tracking-widest text-[9px] py-2.5 sm:py-3 cursor-pointer">
                    <Linkedin className="h-4 w-4 mr-2" /> LinkedIn
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => handleShare('whatsapp')} className="font-bold uppercase tracking-widest text-[9px] py-2.5 sm:py-3 cursor-pointer">
                    WhatsApp
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </header>

        {/* Content Sections */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 sm:gap-16">
          <div className="lg:col-span-2 space-y-12 sm:space-y-16">
            <DetailSection 
              title="Radical Problem Definition" 
              subtitle="The root cause identified for systemic failure"
              icon={Target}
            >
              <div className="space-y-4 sm:space-y-6">
                <div className="bg-muted/30 p-3 sm:p-4 rounded-xl inline-block border">
                   <p className="text-[9px] sm:text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-1">Impacted Population</p>
                   <p className="text-xs sm:text-sm font-bold uppercase tracking-tight">{idea.targetGroup}</p>
                </div>
                <div className="p-6 sm:p-8 bg-destructive/5 border-l-4 sm:border-l-8 border-destructive rounded-r-2xl sm:rounded-r-3xl text-base sm:text-xl font-medium leading-relaxed">
                  {idea.whyUnacceptable}
                </div>
              </div>
            </DetailSection>

            <DetailSection 
              title="The Ideal System" 
              subtitle="Desired outcome of the structural intervention"
              icon={Eye}
            >
              <div className="p-6 sm:p-8 bg-primary/5 border-l-4 sm:border-l-8 border-primary rounded-r-2xl sm:rounded-r-3xl text-base sm:text-xl leading-relaxed font-black uppercase tracking-tighter italic">
                &quot;{idea.visionIdealWorld || idea.vision}&quot;
              </div>
            </DetailSection>

            <DetailSection 
              title="Architecture of Reform" 
              subtitle="Step-by-step roadmap for implementation"
              icon={ShieldCheck}
            >
              <div className="prose prose-slate max-w-none text-sm sm:text-lg text-muted-foreground leading-relaxed whitespace-pre-wrap font-medium">
                {idea.proposedApproach}
              </div>
            </DetailSection>

            <div className="flex items-center gap-3 sm:gap-4 text-[9px] sm:text-[10px] font-black uppercase tracking-widest text-muted-foreground bg-muted/20 p-5 sm:p-6 rounded-[1.5rem] sm:rounded-[2rem] border border-dashed text-center sm:text-left">
              <MessageSquareOff className="h-4 w-4 sm:h-5 sm:w-5 shrink-0" />
              Reactive debate is disabled to focus on structural engineering.
            </div>
          </div>

          {/* Sidebar Info */}
          <aside className="space-y-6 sm:space-y-8">
            <div className="p-6 sm:p-8 border-2 rounded-[1.5rem] sm:rounded-[2.5rem] bg-card space-y-6 sm:space-y-8 shadow-sm">
              <h4 className="font-black text-[10px] sm:text-xs uppercase tracking-[0.15em] sm:tracking-[0.2em] text-muted-foreground border-b pb-3 sm:pb-4 leading-none">Metadata Analysis</h4>
              <div className="space-y-6 sm:space-y-8">
                <MetaItem label="Current Reality" value={idea.currentReality} />
                <MetaItem label="Collaboration Status" value={idea.openToCollaboration || idea.collaboration} />
                <div className="pt-2 sm:pt-4">
                  <p className="text-[9px] sm:text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-2 sm:mb-3">Verification</p>
                  <Badge className="bg-green-100 text-green-700 border-green-200 px-3 sm:px-4 py-1 sm:py-1.5 rounded-full font-bold text-[8px] sm:text-[10px] uppercase tracking-widest">
                    <CheckCircle2 className="h-3 w-3 mr-1.5 sm:mr-2" />
                    Verified Blueprint
                  </Badge>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}

function DetailSection({ title, subtitle, icon: Icon, children }: { title: string, subtitle: string, icon: any, children: React.ReactNode }) {
  return (
    <section className="space-y-4 sm:space-y-6">
      <div className="flex items-center gap-3 sm:gap-4">
        <div className="h-10 w-10 sm:h-12 sm:w-12 rounded-xl sm:rounded-[1.2rem] bg-primary/10 flex items-center justify-center text-primary shadow-inner shrink-0">
          <Icon className="h-5 w-5 sm:h-6 sm:w-6" />
        </div>
        <div>
          <h3 className="text-xl sm:text-2xl font-black uppercase tracking-tighter leading-tight">{title}</h3>
          <p className="text-[8px] sm:text-[10px] font-bold uppercase tracking-widest text-muted-foreground">{subtitle}</p>
        </div>
      </div>
      {children}
    </section>
  );
}

function MetaItem({ label, value }: { label: string, value: string }) {
  return (
    <div className="space-y-1.5 sm:space-y-2">
      <p className="text-[9px] sm:text-[10px] font-black uppercase tracking-widest text-muted-foreground">{label}</p>
      <p className="text-xs sm:text-sm font-bold leading-relaxed uppercase tracking-tight">{value}</p>
    </div>
  );
}
