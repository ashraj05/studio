'use client';

import { useState } from 'react';
import Link from 'next/link';
import { CATEGORIES } from '@/lib/constants';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Search, Filter, ArrowRight, Star, Clock } from 'lucide-react';
import { useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection, query, orderBy, where } from 'firebase/firestore';

export default function ExplorePage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const firestore = useFirestore();

  // Memoize Query for real-time Firestore sync
  const ideasQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    const base = collection(firestore, 'ideas');
    if (selectedCategory !== 'all') {
      return query(base, where('category', '==', selectedCategory), orderBy('createdAt', 'desc'));
    }
    return query(base, orderBy('createdAt', 'desc'));
  }, [firestore, selectedCategory]);

  const { data: ideas, isLoading } = useCollection(ideasQuery);

  const filteredIdeas = ideas?.filter(idea => {
    if (!searchQuery) return true;
    const q = searchQuery.toLowerCase();
    return (
      idea.desiredOutcome.toLowerCase().includes(q) ||
      idea.visionIdealWorld?.toLowerCase().includes(q) ||
      idea.contributorName?.toLowerCase().includes(q)
    );
  }) || [];

  return (
    <div className="space-y-8 sm:space-y-12 py-6 sm:py-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 sm:gap-8 border-b pb-6 sm:pb-10">
        <div className="space-y-3 sm:space-y-4 text-center md:text-left">
          <Badge variant="outline" className="px-3 sm:px-4 py-1 text-primary border-primary/20 bg-primary/5 uppercase tracking-widest font-bold text-[9px] sm:text-[10px]">The Knowledge Base</Badge>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tighter uppercase">Idea Explorer</h1>
          <p className="text-muted-foreground text-base sm:text-lg max-w-xl leading-relaxed">
            A public repository of systemic reforms. Discover, validate, and collaborate on solutions for India's infrastructure of trust.
          </p>
        </div>
        
        <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4 w-full md:w-auto">
          <div className="relative w-full sm:w-64 md:w-72">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Filter by keyword..."
              className="pl-10 h-11 sm:h-12 bg-muted/50 border-none shadow-inner text-sm"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <div className="w-full sm:w-64 md:w-72">
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="h-11 sm:h-12 bg-muted/50 border-none shadow-inner text-sm">
                <Filter className="mr-2 h-4 w-4 text-muted-foreground" />
                <SelectValue placeholder="System Domain" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Domains</SelectItem>
                {CATEGORIES.map((cat) => (
                  <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="h-64 sm:h-80 rounded-[1.5rem] sm:rounded-[2rem] bg-muted animate-pulse" />
          ))}
        </div>
      ) : filteredIdeas.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredIdeas.map((idea) => (
            <IdeaCard key={idea.id} idea={idea} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 sm:py-24 border border-dashed rounded-[1.5rem] sm:rounded-[3rem] bg-muted/10 space-y-4 sm:space-y-6 px-4">
          <div className="h-16 w-16 sm:h-20 sm:w-20 rounded-full bg-muted mx-auto flex items-center justify-center">
            <Search className="h-6 w-6 sm:h-8 sm:w-8 text-muted-foreground" />
          </div>
          <div className="space-y-1 sm:space-y-2">
            <p className="text-xl sm:text-2xl font-black uppercase tracking-tighter">No blueprints found</p>
            <p className="text-muted-foreground text-sm">Adjust your filters or submit a new proposal to the lab.</p>
          </div>
          <Button variant="outline" onClick={() => {setSelectedCategory('all'); setSearchQuery('');}} className="font-bold border-2">
            Clear all filters
          </Button>
        </div>
      )}
    </div>
  );
}

function IdeaCard({ idea }: { idea: any }) {
  const dateStr = idea.createdAt?.seconds 
    ? new Date(idea.createdAt.seconds * 1000).toLocaleDateString()
    : 'Recently';

  return (
    <Card className="flex flex-col h-full border-none shadow-lg hover:shadow-2xl transition-all duration-500 rounded-[1.5rem] sm:rounded-[2rem] overflow-hidden group">
      <CardHeader className="space-y-3 sm:space-y-4 p-6 sm:p-8">
        <div className="flex items-center justify-between gap-2">
          <Badge variant="secondary" className="font-black text-[8px] sm:text-[10px] uppercase tracking-widest bg-primary/10 text-primary px-2 sm:px-3 py-1 truncate">
            {idea.category}
          </Badge>
          {idea.isFeatured && (
            <Badge className="bg-amber-100 text-amber-700 border-amber-200 shrink-0 text-[8px] sm:text-[10px]">
              <Star className="h-3 w-3 mr-1 fill-current" />
              Featured
            </Badge>
          )}
        </div>
        <CardTitle className="text-xl sm:text-2xl font-black line-clamp-2 leading-[1.1] uppercase tracking-tighter group-hover:text-primary transition-colors">
          {idea.desiredOutcome}
        </CardTitle>
      </CardHeader>
      <CardContent className="flex-1 px-6 sm:px-8 pb-6 sm:pb-8">
        <div className="space-y-4 sm:space-y-6">
          <div className="relative">
            <div className="absolute -left-3 sm:-left-4 top-0 bottom-0 w-1 bg-primary/20 rounded-full" />
            <span className="text-[8px] sm:text-[10px] uppercase font-black text-muted-foreground tracking-widest block mb-1 sm:mb-2">Vision Statement</span>
            <p className="text-xs sm:text-sm text-muted-foreground line-clamp-3 leading-relaxed font-medium italic">
              &quot;{idea.visionIdealWorld || idea.vision}&quot;
            </p>
          </div>
          <div className="flex flex-wrap gap-1.5 sm:gap-2">
            {(idea.natureOfIdea || idea.natures || []).map((n: string) => (
              <span key={n} className="text-[8px] sm:text-[9px] px-2 sm:px-3 py-1 rounded-full border border-primary/10 bg-muted/30 font-bold uppercase tracking-widest">{n}</span>
            ))}
          </div>
        </div>
      </CardContent>
      <CardFooter className="p-6 sm:p-8 pt-0 flex items-center justify-between">
        <div className="flex items-center gap-1.5 sm:gap-2 text-[9px] sm:text-xs text-muted-foreground font-bold uppercase tracking-widest">
          <Clock className="h-3 w-3" />
          {dateStr}
        </div>
        <Button variant="link" size="sm" asChild className="text-primary font-black uppercase tracking-widest p-0 h-auto group/btn text-[9px] sm:text-xs">
          <Link href={`/ideas/${idea.id}`} className="flex items-center">
            View Design
            <ArrowRight className="ml-1.5 sm:ml-2 h-3.5 w-3.5 sm:h-4 sm:w-4 group-hover/btn:translate-x-1.5 sm:group-hover/btn:translate-x-2 transition-transform" />
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
