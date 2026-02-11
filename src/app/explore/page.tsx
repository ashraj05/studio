'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { CATEGORIES, type Category, type IdeaSubmission } from '@/lib/constants';
import { getIdeas } from '@/app/actions/ideas';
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
import { Search, Filter, ArrowRight, Star } from 'lucide-react';

export default function ExplorePage() {
  const [ideas, setIdeas] = useState<IdeaSubmission[]>([]);
  const [filteredIdeas, setFilteredIdeas] = useState<IdeaSubmission[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchIdeas() {
      setIsLoading(true);
      const data = await getIdeas();
      setIdeas(data);
      setFilteredIdeas(data);
      setIsLoading(false);
    }
    fetchIdeas();
  }, []);

  useEffect(() => {
    let result = ideas;
    if (selectedCategory !== 'all') {
      result = result.filter(i => i.category === selectedCategory);
    }
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(i => 
        i.desiredOutcome.toLowerCase().includes(q) || 
        i.vision.toLowerCase().includes(q) ||
        i.category.toLowerCase().includes(q)
      );
    }
    setFilteredIdeas(result);
  }, [selectedCategory, searchQuery, ideas]);

  return (
    <div className="space-y-10 py-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-2">
          <h1 className="text-3xl font-bold tracking-tight">Idea Explorer</h1>
          <p className="text-muted-foreground">Discover structured solutions to India&apos;s systemic challenges.</p>
        </div>
        
        <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto">
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search problems..."
              className="pl-9"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <div className="w-full sm:w-64">
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger>
                <Filter className="mr-2 h-4 w-4 text-muted-foreground" />
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                {CATEGORIES.map((cat) => (
                  <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="h-64 rounded-xl bg-muted animate-pulse" />
          ))}
        </div>
      ) : filteredIdeas.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredIdeas.map((idea) => (
            <IdeaCard key={idea.id} idea={idea} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 border rounded-3xl bg-muted/20">
          <p className="text-lg text-muted-foreground">No ideas found matching your criteria.</p>
          <Button variant="link" onClick={() => {setSelectedCategory('all'); setSearchQuery('');}} className="mt-2">
            Clear all filters
          </Button>
        </div>
      )}
    </div>
  );
}

function IdeaCard({ idea }: { idea: IdeaSubmission }) {
  return (
    <Card className="flex flex-col h-full hover:shadow-md transition-shadow duration-300 border-primary/10">
      <CardHeader className="space-y-1">
        <div className="flex items-center justify-between mb-2">
          <Badge variant="secondary" className="font-normal text-[10px] uppercase tracking-wider bg-primary/10 text-primary-foreground/70">
            {idea.category}
          </Badge>
          {idea.isFeatured && (
            <Badge className="bg-amber-100 text-amber-700 border-amber-200">
              <Star className="h-3 w-3 mr-1 fill-current" />
              Featured
            </Badge>
          )}
        </div>
        <CardTitle className="text-lg font-semibold line-clamp-2 leading-tight">
          {idea.desiredOutcome}
        </CardTitle>
      </CardHeader>
      <CardContent className="flex-1">
        <div className="space-y-4">
          <div>
            <span className="text-xs uppercase font-bold text-muted-foreground tracking-tighter">Vision Statement</span>
            <p className="text-sm text-muted-foreground line-clamp-3 mt-1 italic">
              &quot;{idea.vision}&quot;
            </p>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {idea.natures.slice(0, 2).map(n => (
              <span key={n} className="text-[10px] px-2 py-0.5 rounded-full border bg-muted/50">{n}</span>
            ))}
            {idea.natures.length > 2 && <span className="text-[10px] px-2 py-0.5">+ {idea.natures.length - 2} more</span>}
          </div>
        </div>
      </CardContent>
      <CardFooter className="pt-4 border-t flex items-center justify-between">
        <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <span className="font-medium">{idea.clearCount}</span> users find this clear
        </div>
        <Button variant="ghost" size="sm" asChild className="text-primary hover:text-primary hover:bg-primary/10">
          <Link href={`/ideas/${idea.id}`}>
            View Details
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}