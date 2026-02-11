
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
import { runClarityCheck } from '@/app/actions/ideas';
import { sendNotificationEmails } from '@/app/actions/email';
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
import { useFirestore } from '@/firebase';
import { collection, doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError } from '@/firebase/errors';

const formSchema = z.object({
  name: z.string().default(''),
  email: z.string().email('Valid email is required to verify submission.').default(''),
  backgroundField: z.enum(BACKGROUND_FIELDS),
  category: z.enum(CATEGORIES),
  targetGroup: z.string().min(3, 'Required').default(''),
  desiredOutcome: z.string().min(5, 'Required').default(''),
  currentReality: z.string().min(5, 'Required').default(''),
  whyUnacceptable: z.string().min(20, 'Please provide more detail.').default(''),
  vision: z.string().min(20, 'Please provide more detail.').default(''),
  proposedApproach: z.string().min(50, 'Please explain your proposed solution in detail.').default(''),
  natures: z.array(z.string()).min(1, 'Select at least one nature of idea.').default([]),
  collaboration: z.enum(['Yes', 'Yes with credit', 'No']).default('Yes'),
});

export default function SubmitIdeaPage() {
  const router = useRouter();
  const { toast } = useToast();
  const db = useFirestore();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [aiAnalysis, setAiAnalysis] = useState<string | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      email: '',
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
    if (!db) return;
    setIsSubmitting(true);
    
    try {
      const ideaRef = doc(collection(db, 'ideas'));
      const ideaId = ideaRef.id;

      const submissionData = {
        id: ideaId,
        contributorName: values.name || '',
        contributorEmail: values.email,
        backgroundField: values.backgroundField,
        category: values.category,
        targetGroup: values.targetGroup,
        desiredOutcome: values.desiredOutcome,
        currentReality: values.currentReality,
        whyUnacceptable: values.whyUnacceptable,
        visionIdealWorld: values.vision,
        proposedApproach: values.proposedApproach,
        natureOfIdea: values.natures,
        openToCollaboration: values.collaboration,
        isFeatured: false,
        clarityScore: 0,
        createdAt: serverTimestamp(),
        clearCount: 0,
        status: 'approved'
      };

      // Firestore Write (Non-blocking pattern as per instructions)
      setDoc(ideaRef, submissionData)
        .then(async () => {
          // Send Real Emails
          await sendNotificationEmails({
            to: values.email,
            contributorName: values.name || 'Citizen',
            category: values.category,
            outcome: values.desiredOutcome
          });

          toast({
            title: "Submission Successful",
            description: "Your idea is now live in the India Accountability Lab.",
          });
          router.push('/explore');
        })
        .catch(async (error) => {
          const permissionError = new FirestorePermissionError({
            path: ideaRef.path,
            operation: 'create',
            requestResourceData: submissionData,
          });
          errorEmitter.emit('permission-error', permissionError);
          throw error;
        });

    } catch (error) {
      console.error(error);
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
        <h1 className="text-3xl font-bold mb-3 tracking-tighter uppercase">Structured Problem Solving</h1>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Fill out this form to architect a systemic solution. 
          Submissions are public documents aimed at building a high-trust society.
        </p>
      </div>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-12">
          {/* Contributor Info */}
          <section className="space-y-6">
            <h2 className="text-xl font-bold border-b pb-2 tracking-tight">01. CONTRIBUTOR IDENTITY</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Name (optional)</FormLabel>
                    <FormControl>
                      <Input placeholder="Your Full Name" {...field} />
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
                      <Input type="email" placeholder="citizen@example.com" {...field} />
                    </FormControl>
                    <FormDescription>Used for verification and notifications.</FormDescription>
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
                    <FormLabel>System Domain</FormLabel>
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
            <h2 className="text-xl font-bold border-b pb-2 tracking-tight">02. RADICAL PROBLEM STATEMENT</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <FormField
                control={form.control}
                name="targetGroup"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Primary Stakeholders Affected</FormLabel>
                    <FormControl>
                      <Input placeholder="Who is affected?" {...field} />
                    </FormControl>
                    <FormDescription>Example: Urban commuters, primary school students.</FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="desiredOutcome"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Defined Goal / Metric</FormLabel>
                    <FormControl>
                      <Input placeholder="What is the systemic success metric?" {...field} />
                    </FormControl>
                    <FormDescription>Example: 30% reduction in traffic time.</FormDescription>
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
                  <FormLabel>Current Status Quo</FormLabel>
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
                      placeholder="Detail the human, economic, or systemic cost of the status quo. Move beyond symptoms." 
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
            <h2 className="text-xl font-bold border-b pb-2 tracking-tight">03. SYSTEMS ARCHITECTURE</h2>
            <FormField
              control={form.control}
              name="vision"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Vision: The Ideal System</FormLabel>
                  <FormControl>
                    <Textarea 
                      placeholder="Describe the world once the systemic blockage is removed." 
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
                  <FormLabel>Proposed Roadmap / Solution</FormLabel>
                  <FormControl>
                    <Textarea 
                      placeholder="Describe the policy shifts, incentive alignments, or institutional reforms needed." 
                      className="min-h-[180px]"
                      {...field} 
                    />
                  </FormControl>
                  <FormDescription>Focus on accountability loops and long-term quality of life.</FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* AI Analysis Button */}
            <div className="bg-primary/5 rounded-2xl p-6 border border-primary/20 space-y-4 shadow-sm">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-primary">
                  <Sparkles className="h-5 w-5" />
                  <h3 className="font-bold uppercase tracking-tight">Clarity Engineering Tool</h3>
                </div>
                <Button 
                  type="button" 
                  variant="outline" 
                  size="sm"
                  onClick={handleClarityAnalysis}
                  disabled={isAnalyzing}
                  className="rounded-full"
                >
                  {isAnalyzing ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : null}
                  Analyze Clarity
                </Button>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                This AI model evaluates your proposal for structural integrity, tone, and logical clarity. 
                Use these insights to transition from "opinion" to "engineered solution."
              </p>
              {aiAnalysis && (
                <Alert className="bg-background border-primary/20">
                  <Info className="h-4 w-4 text-primary" />
                  <AlertTitle className="font-bold text-primary">ANALYSIS REPORT</AlertTitle>
                  <AlertDescription className="text-sm whitespace-pre-wrap mt-2 leading-relaxed">
                    {aiAnalysis}
                  </AlertDescription>
                </Alert>
              )}
            </div>
          </section>

          {/* Meta */}
          <section className="space-y-6">
            <h2 className="text-xl font-bold border-b pb-2 tracking-tight">04. CLASSIFICATION</h2>
            <div className="space-y-4">
              <FormLabel>Nature of Intervention (Select all that apply)</FormLabel>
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
                          <FormLabel className="font-medium text-sm">{nature}</FormLabel>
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
                  <FormLabel>Open to Systemic Collaboration?</FormLabel>
                  <FormControl>
                    <RadioGroup
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                      className="flex flex-col space-y-2"
                    >
                      <FormItem className="flex items-center space-x-3 space-y-0">
                        <FormControl>
                          <RadioGroupItem value="Yes" />
                        </FormControl>
                        <FormLabel className="font-normal">Yes, I am available to discuss further.</FormLabel>
                      </FormItem>
                      <FormItem className="flex items-center space-x-3 space-y-0">
                        <FormControl>
                          <RadioGroupItem value="Yes with credit" />
                        </FormControl>
                        <FormLabel className="font-normal">Yes, but I require attribution for the design.</FormLabel>
                      </FormItem>
                      <FormItem className="flex items-center space-x-3 space-y-0">
                        <FormControl>
                          <RadioGroupItem value="No" />
                        </FormControl>
                        <FormLabel className="font-normal">No, this is a one-time contribution.</FormLabel>
                      </FormItem>
                    </RadioGroup>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </section>

          <div className="pt-8 border-t">
            <Button 
              type="submit" 
              size="lg" 
              className="w-full md:w-auto px-12 h-14 font-black uppercase tracking-widest shadow-xl transition-all hover:-translate-y-1" 
              disabled={isSubmitting}
            >
              {isSubmitting ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : <Send className="h-4 w-4 mr-2" />}
              Publish Proposal
            </Button>
          </div>
        </form>
      </Form>
    </div>
  );
}
