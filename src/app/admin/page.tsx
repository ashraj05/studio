'use client';

import { useState, useEffect } from 'react';
import { getIdeas, toggleFeatured } from '@/app/actions/ideas';
import { type IdeaSubmission } from '@/lib/constants';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Star, ExternalLink, MoreHorizontal, CheckCircle2, AlertCircle } from 'lucide-react';
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from '@/components/ui/dropdown-menu';
import Link from 'next/link';
import { useToast } from '@/hooks/use-toast';

export default function AdminDashboard() {
  const [ideas, setIdeas] = useState<IdeaSubmission[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    async function fetchIdeas() {
      const data = await getIdeas();
      setIdeas(data);
      setIsLoading(false);
    }
    fetchIdeas();
  }, []);

  async function handleToggleFeatured(id: string) {
    await toggleFeatured(id);
    setIdeas(ideas.map(i => i.id === id ? { ...i, isFeatured: !i.isFeatured } : i));
    toast({
      title: "Status Updated",
      description: "Idea feature status has been toggled.",
    });
  }

  return (
    <div className="py-8 space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Admin Dashboard</h1>
          <p className="text-muted-foreground">Manage and review incoming idea submissions.</p>
        </div>
        <Badge variant="outline" className="px-4 py-1">
          {ideas.length} Submissions Total
        </Badge>
      </div>

      <div className="border rounded-2xl overflow-hidden bg-card shadow-sm">
        <Table>
          <TableHeader className="bg-muted/50">
            <TableRow>
              <TableHead className="w-[100px]">Status</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Goal</TableHead>
              <TableHead>Contributor</TableHead>
              <TableHead>Date</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              [...Array(5)].map((_, i) => (
                <TableRow key={i}>
                  <TableCell colSpan={6} className="h-16 text-center animate-pulse bg-muted/20" />
                </TableRow>
              ))
            ) : ideas.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} className="h-32 text-center text-muted-foreground">
                  No submissions yet.
                </TableCell>
              </TableRow>
            ) : (
              ideas.map((idea) => (
                <TableRow key={idea.id} className="hover:bg-muted/5">
                  <TableCell>
                    {idea.status === 'approved' ? (
                      <Badge variant="outline" className="text-green-600 border-green-200 bg-green-50">
                        <CheckCircle2 className="h-3 w-3 mr-1" />
                        Live
                      </Badge>
                    ) : (
                      <Badge variant="outline" className="text-amber-600 border-amber-200 bg-amber-50">
                        <AlertCircle className="h-3 w-3 mr-1" />
                        Pending
                      </Badge>
                    )}
                  </TableCell>
                  <TableCell className="max-w-[150px] truncate font-medium">
                    {idea.category}
                  </TableCell>
                  <TableCell className="max-w-[250px] truncate">
                    {idea.desiredOutcome}
                  </TableCell>
                  <TableCell>
                    <div className="text-sm font-medium">{idea.name || 'Anonymous'}</div>
                    <div className="text-xs text-muted-foreground">{idea.email}</div>
                  </TableCell>
                  <TableCell className="text-xs text-muted-foreground">
                    {new Date(idea.createdAt).toLocaleDateString()}
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        onClick={() => handleToggleFeatured(idea.id)}
                        className={idea.isFeatured ? "text-amber-500" : "text-muted-foreground"}
                        title={idea.isFeatured ? "Unfeature" : "Feature"}
                      >
                        <Star className={`h-4 w-4 ${idea.isFeatured ? 'fill-current' : ''}`} />
                      </Button>
                      
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem asChild>
                            <Link href={`/ideas/${idea.id}`}>
                              <ExternalLink className="mr-2 h-4 w-4" /> View Details
                            </Link>
                          </DropdownMenuItem>
                          <DropdownMenuItem className="text-destructive">
                            Delete Submission
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}