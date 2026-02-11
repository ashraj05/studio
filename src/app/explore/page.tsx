
'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { CATEGORIES, type Category } from '@/lib/constants';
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
import { collection, query, orderBy, where, type DocumentData } from 'firebase/firestore';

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
    <div className="space-y-12 py-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 border-b pb-10">
        <div className="space-y-4">
          <Badge variant="outline" className="px-4 py-1 text-primary border-primary/20 bg-primary/5 uppercase tracking-widest font-bold">The Knowledge Base</Badge>
          <h1 className="text-4xl md:text-5xl font-black tracking-tighter uppercase">Idea Explorer</h1>
          <p className="text-muted-foreground text-lg max-w-xl leading-relaxed">
            A public repository of systemic reforms. Discover, validate, and collaborate on solutions for India's infrastructure of trust.
          </p>
        </div>
        
        <div className="flex flex-col sm:flex-row items-center gap-4 w-full md:w-auto">
          <div className="relative w-full sm:w-72">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Filter by keyword..."
              className="pl-10 h-12 bg-muted/50 border-none shadow-inner"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <div className="w-full sm:w-72">
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="h-12 bg-muted/50 border-none shadow-inner">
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
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="h-80 rounded-3xl bg-muted animate-pulse" />
          ))}
        </div>
      ) : filteredIdeas.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredIdeas.map((idea) => (
            <IdeaCard key={idea.id} idea={idea} />
          ))}
        </div>
      ) : (
        <div className="text-center py-24 border border-dashed rounded-[3rem] bg-muted/10 space-y-6">
          <div className="h-20 w-20 rounded-full bg-muted mx-auto flex items-center justify-center">
            <Search className="h-8 w-8 text-muted-foreground" />
          </div>
          <div className="space-y-2">
            <p className="text-2xl font-black uppercase tracking-tighter">No blueprints found</p>
            <p className="text-muted-foreground">Adjust your filters or submit a new proposal to the lab.</p>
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
    <Card className="flex flex-col h-full border-none shadow-lg hover:shadow-2xl transition-all duration-500 rounded-[2rem] overflow-hidden group">
      <CardHeader className="space-y-4 p-8">
        <div className="flex items-center justify-between">
          <Badge variant="secondary" className="font-black text-[10px] uppercase tracking-widest bg-primary/10 text-primary px-3 py-1">
            {idea.category}
          </Badge>
          {idea.isFeatured && (
            <Badge className="bg-amber-100 text-amber-700 border-amber-200">
              <Star className="h-3 w-3 mr-1 fill-current" />
              Featured
            </Badge>
          )}
        </div>
        <CardTitle className="text-2xl font-black line-clamp-2 leading-[1.1] uppercase tracking-tighter group-hover:text-primary transition-colors">
          {idea.desiredOutcome}
        </CardTitle>
      </CardHeader>
      <CardContent className="flex-1 px-8 pb-8">
        <div className="space-y-6">
          <div className="relative">
            <div className="absolute -left-4 top-0 bottom-0 w-1 bg-primary/20 rounded-full" />
            <span className="text-[10px] uppercase font-black text-muted-foreground tracking-widest block mb-2">Vision Statement</span>
            <p className="text-sm text-muted-foreground line-clamp-3 leading-relaxed font-medium italic">
              &quot;{idea.visionIdealWorld || idea.vision}&quot;
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {(idea.natureOfIdea || idea.natures || []).map((n: string) => (
              <span key={n} className="text-[9px] px-3 py-1 rounded-full border border-primary/10 bg-muted/30 font-bold uppercase tracking-widest">{n}</span>
            ))}
          </div>
        </div>
      </CardContent>
      <CardFooter className="p-8 pt-0 flex items-center justify-between">
        <div className="flex items-center gap-2 text-xs text-muted-foreground font-bold uppercase tracking-widest">
          <Clock className="h-3 w-3" />
          {dateStr}
        </div>
        <Button variant="link" size="sm" asChild className="text-primary font-black uppercase tracking-widest p-0 h-auto group/btn">
          <Link href={`/ideas/${idea.id}`} className="flex items-center">
            View Design
            <ArrowRight className="ml-2 h-4 w-4 group-hover/btn:translate-x-2 transition-transform" />
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
