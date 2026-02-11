'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { getIdeaById, incrementClearCount } from '@/app/actions/ideas';
import { type IdeaSubmission } from '@/lib/constants';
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
  Linkedin
} from 'lucide-react';
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from '@/components/ui/dropdown-menu';
import { useToast } from '@/hooks/use-toast';

export default function IdeaDetailPage() {
  const { id } = useParams();
  const router = useRouter();
  const { toast } = useToast();
  const [idea, setIdea] = useState<IdeaSubmission | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isMarkingClear, setIsMarkingClear] = useState(false);

  useEffect(() => {
    async function fetchIdea() {
      if (typeof id === 'string') {
        const data = await getIdeaById(id);
        if (data) setIdea(data);
        setIsLoading(false);
      }
    }
    fetchIdea();
  }, [id]);

  async function handleMarkClear() {
    if (!idea) return;
    setIsMarkingClear(true);
    await incrementClearCount(idea.id);
    setIdea({ ...idea, clearCount: idea.clearCount + 1 });
    setIsMarkingClear(false);
    toast({
      title: "Marked as Clear",
      description: "Thank you for validating this proposal's clarity.",
    });
  }

  function handleShare(platform: string) {
    const url = window.location.href;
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
    return <div className="max-w-4xl mx-auto py-20 text-center text-muted-foreground">Loading idea details...</div>;
  }

  if (!idea) {
    return <div className="max-w-4xl mx-auto py-20 text-center text-muted-foreground">Idea not found.</div>;
  }

  return (
    <div className="max-w-4xl mx-auto py-8 px-4">
      <Button variant="ghost" onClick={() => router.back()} className="mb-6 group">
        <ChevronLeft className="mr-2 h-4 w-4 group-hover:-translate-x-1 transition-transform" />
        Back to Explorer
      </Button>

      <div className="space-y-10">
        {/* Header */}
        <header className="space-y-6">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="outline" className="text-xs bg-primary/5 text-primary border-primary/20">
              {idea.category}
            </Badge>
            {idea.natures.map(n => (
              <Badge key={n} variant="secondary" className="text-xs font-normal">
                {n}
              </Badge>
            ))}
          </div>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-balance leading-tight">
            {idea.desiredOutcome}
          </h1>
          <div className="flex items-center justify-between py-4 border-y border-dashed">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-muted flex items-center justify-center font-semibold text-muted-foreground">
                {idea.name ? idea.name[0] : 'A'}
              </div>
              <div>
                <p className="text-sm font-medium">{idea.name || 'Anonymous Contributor'}</p>
                <p className="text-xs text-muted-foreground">{idea.backgroundField} • {new Date(idea.createdAt).toLocaleDateString()}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button 
                variant="outline" 
                size="sm" 
                onClick={handleMarkClear} 
                disabled={isMarkingClear}
                className="gap-2 rounded-full border-secondary/30 hover:bg-secondary/5 text-secondary-foreground"
              >
                <ThumbsUp className="h-4 w-4" />
                This is Clear ({idea.clearCount})
              </Button>
              
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" size="sm" className="gap-2 rounded-full">
                    <Share2 className="h-4 w-4" />
                    Share
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem onClick={() => handleShare('twitter')}>
                    <Twitter className="h-4 w-4 mr-2" /> Twitter
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => handleShare('linkedin')}>
                    <Linkedin className="h-4 w-4 mr-2" /> LinkedIn
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => handleShare('whatsapp')}>
                    Share on WhatsApp
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </header>

        {/* Content Sections */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="md:col-span-2 space-y-12">
            <DetailSection 
              title="The Radical Problem Statement" 
              subtitle="Why this status quo is unacceptable"
              icon={Target}
            >
              <div className="space-y-4">
                <p className="text-muted-foreground italic leading-relaxed">
                  Target Group: <span className="text-foreground not-italic font-medium">{idea.targetGroup}</span>
                </p>
                <div className="p-6 bg-destructive/5 border border-destructive/10 rounded-2xl text-foreground leading-relaxed">
                  {idea.whyUnacceptable}
                </div>
              </div>
            </DetailSection>

            <DetailSection 
              title="The Vision" 
              subtitle="The ideal world we aim to create"
              icon={Eye}
            >
              <div className="p-6 bg-primary/5 border border-primary/10 rounded-2xl text-foreground leading-relaxed font-medium">
                {idea.vision}
              </div>
            </DetailSection>

            <DetailSection 
              title="Proposed Approach & Systems Reform" 
              subtitle="The roadmap to transformation"
              icon={ShieldCheck}
            >
              <div className="prose prose-slate max-w-none text-foreground leading-relaxed whitespace-pre-wrap">
                {idea.proposedApproach}
              </div>
            </DetailSection>

            <div className="flex items-center gap-2 text-xs text-muted-foreground bg-muted/20 p-4 rounded-xl">
              <MessageSquareOff className="h-4 w-4" />
              Comments are currently disabled to focus on structural improvements over reactive debate.
            </div>
          </div>

          {/* Sidebar Info */}
          <aside className="space-y-6">
            <div className="p-6 border rounded-2xl bg-muted/10 space-y-4">
              <h4 className="font-semibold text-sm uppercase tracking-wider text-muted-foreground">Metadata</h4>
              <div className="space-y-4 text-sm">
                <div>
                  <p className="text-muted-foreground mb-1">Current Reality</p>
                  <p className="font-medium">{idea.currentReality}</p>
                </div>
                <div>
                  <p className="text-muted-foreground mb-1">Collaboration</p>
                  <Badge variant="secondary">{idea.collaboration}</Badge>
                </div>
                <div>
                  <p className="text-muted-foreground mb-1">Status</p>
                  <Badge className="bg-green-100 text-green-700 border-green-200">
                    <CheckCircle2 className="h-3 w-3 mr-1" />
                    Verified Submission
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
    <section className="space-y-4">
      <div className="flex items-center gap-3">
        <div className="h-10 w-10 rounded-xl bg-muted/50 flex items-center justify-center text-muted-foreground">
          <Icon className="h-5 w-5" />
        </div>
        <div>
          <h3 className="text-xl font-bold">{title}</h3>
          <p className="text-sm text-muted-foreground">{subtitle}</p>
        </div>
      </div>
      {children}
    </section>
  );
}