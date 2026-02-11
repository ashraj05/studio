'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { 
  CATEGORIES, 
  BACKGROUND_FIELDS, 
  IDEA_NATURES,
  type IdeaNature
} from '@/lib/constants';
import { submitIdea, runClarityCheck } from '@/app/actions/ideas';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Sparkles, Send, Info } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

const formSchema = z.object({
  name: z.string().optional(),
  email: z.string().email('Valid email is required to verify submission.'),
  backgroundField: z.enum(BACKGROUND_FIELDS),
  category: z.enum(CATEGORIES),
  targetGroup: z.string().min(3, 'Required'),
  desiredOutcome: z.string().min(5, 'Required'),
  currentReality: z.string().min(5, 'Required'),
  whyUnacceptable: z.string().min(20, 'Please provide more detail.'),
  vision: z.string().min(20, 'Please provide more detail.'),
  proposedApproach: z.string().min(50, 'Please explain your proposed solution in detail.'),
  natures: z.array(z.string()).min(1, 'Select at least one nature of idea.'),
  collaboration: z.enum(['Yes', 'Yes with credit', 'No']),
});

export default function SubmitIdeaPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [aiAnalysis, setAiAnalysis] = useState<string | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      email: '',
      backgroundField: undefined,
      category: undefined,
      targetGroup: '',
      desiredOutcome: '',
      currentReality: '',
      whyUnacceptable: '',
      vision: '',
      proposedApproach: '',
      natures: [],
      collaboration: 'Yes',
    },
  });

  async function handleClarityAnalysis() {
    const approach = form.getValues('proposedApproach');
    const vision = form.getValues('vision');
    const why = form.getValues('whyUnacceptable');
    
    if (!approach || !vision || !why) {
      toast({
        title: "More content needed",
        description: "Please fill out the Vision, Proposed Approach, and Why This Is Unacceptable sections first.",
        variant: "destructive"
      });
      return;
    }

    setIsAnalyzing(true);
    const textToAnalyze = `
      PROBLEM: ${why}
      VISION: ${vision}
      APPROACH: ${approach}
    `;
    
    const result = await runClarityCheck(textToAnalyze);
    setAiAnalysis(result);
    setIsAnalyzing(false);
  }

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsSubmitting(true);
    try {
      const result = await submitIdea({
        ...values,
        backgroundField: values.backgroundField as any,
        category: values.category as any,
        natures: values.natures as IdeaNature[],
        collaboration: values.collaboration as any,
      });
      
      if (result.success) {
        toast({
          title: "Submission Successful",
          description: "Your idea has been sent to the admin for review.",
        });
        router.push('/explore');
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Something went wrong. Please try again.",
        variant: "destructive"
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="max-w-4xl mx-auto py-8">
      <div className="mb-10 text-center">
        <h1 className="text-3xl font-bold mb-3">Structured Problem Solving</h1>
        <p className="text-muted-foreground">
          Fill out this form to submit your idea for improving systems in India. 
          Use the AI Clarity Tool to refine your proposal.
        </p>
      </div>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-12">
          {/* Contributor Info */}
          <section className="space-y-6">
            <h2 className="text-xl font-semibold border-b pb-2">Contributor Info</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Name (optional)</FormLabel>
                    <FormControl>
                      <Input placeholder="Your Name" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email (required)</FormLabel>
                    <FormControl>
                      <Input type="email" placeholder="email@example.com" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <FormField
                control={form.control}
                name="backgroundField"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Background / Field</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select your background" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {BACKGROUND_FIELDS.map((bg) => (
                          <SelectItem key={bg} value={bg}>{bg}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="category"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Category</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select a category" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {CATEGORIES.map((cat) => (
                          <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
          </section>

          {/* Radical Problem Statement */}
          <section className="space-y-6">
            <h2 className="text-xl font-semibold border-b pb-2">Radical Problem Statement</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <FormField
                control={form.control}
                name="targetGroup"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Target Group</FormLabel>
                    <FormControl>
                      <Input placeholder="Who is affected?" {...field} />
                    </FormControl>
                    <FormDescription>Example: Middle-class urban commuters</FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="desiredOutcome"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Desired Outcome</FormLabel>
                    <FormControl>
                      <Input placeholder="What is the goal?" {...field} />
                    </FormControl>
                    <FormDescription>Example: 30% reduction in traffic time</FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <FormField
              control={form.control}
              name="currentReality"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Current Reality / Existing Solution</FormLabel>
                  <FormControl>
                    <Input placeholder="How is it currently managed?" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="whyUnacceptable"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Why This Is Unacceptable</FormLabel>
                  <FormControl>
                    <Textarea 
                      placeholder="Detail the human, economic, or systemic cost of the status quo." 
                      className="min-h-[120px]"
                      {...field} 
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </section>

          {/* Vision & Proposed Approach */}
          <section className="space-y-6">
            <h2 className="text-xl font-semibold border-b pb-2">Vision & Proposed Approach</h2>
            <FormField
              control={form.control}
              name="vision"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Vision: Ideal World</FormLabel>
                  <FormControl>
                    <Textarea 
                      placeholder="Describe how the world looks when this problem is solved." 
                      className="min-h-[120px]"
                      {...field} 
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="proposedApproach"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Proposed Approach / Solution</FormLabel>
                  <FormControl>
                    <Textarea 
                      placeholder="Describe the systemic changes, policy shifts, or products needed." 
                      className="min-h-[180px]"
                      {...field} 
                    />
                  </FormControl>
                  <FormDescription>Focus on systems thinking and long-term sustainability.</FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* AI Analysis Button */}
            <div className="bg-primary/5 rounded-2xl p-6 border border-primary/20 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-primary" />
                  <h3 className="font-semibold">AI Clarity & Integrity Tool</h3>
                </div>
                <Button 
                  type="button" 
                  variant="outline" 
                  onClick={handleClarityAnalysis}
                  disabled={isAnalyzing}
                >
                  {isAnalyzing ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : null}
                  Analyze for Clarity
                </Button>
              </div>
              <p className="text-xs text-muted-foreground">
                Our AI analyzes your text for clarity, integrity, and tone. 
                Use these suggestions to refine your proposal before final submission.
              </p>
              {aiAnalysis && (
                <Alert className="bg-background">
                  <Info className="h-4 w-4" />
                  <AlertTitle>AI Suggestions</AlertTitle>
                  <AlertDescription className="text-sm whitespace-pre-wrap mt-2">
                    {aiAnalysis}
                  </AlertDescription>
                </Alert>
              )}
            </div>
          </section>

          {/* Meta */}
          <section className="space-y-6">
            <h2 className="text-xl font-semibold border-b pb-2">Meta Information</h2>
            <div className="space-y-4">
              <FormLabel>Nature of Idea (Select all that apply)</FormLabel>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {IDEA_NATURES.map((nature) => (
                  <FormField
                    key={nature}
                    control={form.control}
                    name="natures"
                    render={({ field }) => {
                      return (
                        <FormItem key={nature} className="flex flex-row items-start space-x-3 space-y-0">
                          <FormControl>
                            <Checkbox
                              checked={field.value?.includes(nature)}
                              onCheckedChange={(checked) => {
                                return checked
                                  ? field.onChange([...field.value, nature])
                                  : field.onChange(
                                      field.value?.filter((value) => value !== nature)
                                    )
                              }}
                            />
                          </FormControl>
                          <FormLabel className="font-normal">{nature}</FormLabel>
                        </FormItem>
                      )
                    }}
                  />
                ))}
              </div>
            </div>

            <FormField
              control={form.control}
              name="collaboration"
              render={({ field }) => (
                <FormItem className="space-y-3">
                  <FormLabel>Open to collaboration?</FormLabel>
                  <FormControl>
                    <RadioGroup
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                      className="flex flex-col space-y-1"
                    >
                      <FormItem className="flex items-center space-x-3 space-y-0">
                        <FormControl>
                          <RadioGroupItem value="Yes" />
                        </FormControl>
                        <FormLabel className="font-normal">Yes</FormLabel>
                      </FormItem>
                      <FormItem className="flex items-center space-x-3 space-y-0">
                        <FormControl>
                          <RadioGroupItem value="Yes with credit" />
                        </FormControl>
                        <FormLabel className="font-normal">Yes with credit</FormLabel>
                      </FormItem>
                      <FormItem className="flex items-center space-x-3 space-y-0">
                        <FormControl>
                          <RadioGroupItem value="No" />
                        </FormControl>
                        <FormLabel className="font-normal">No</FormLabel>
                      </FormItem>
                    </RadioGroup>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </section>

          <div className="pt-6 border-t">
            <Button type="submit" size="lg" className="w-full md:w-auto" disabled={isSubmitting}>
              {isSubmitting ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : <Send className="h-4 w-4 mr-2" />}
              Submit Idea to India Accountability Lab
            </Button>
          </div>
        </form>
      </Form>
    </div>
  );
}
