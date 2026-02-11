'use server';

import { suggestImprovements } from '@/ai/flows/suggest-improvements';
import { type IdeaSubmission, type Category } from '@/lib/constants';
import { revalidatePath } from 'next/cache';

// Mock storage for demo purposes. 
// In a real app, this would use Firestore.
let mockIdeas: IdeaSubmission[] = [
  {
    id: '1',
    name: 'Initial Contributor',
    email: 'citizen@example.com',
    backgroundField: 'Professional',
    category: 'Urban Infrastructure & Cities',
    targetGroup: 'Commuters in tier-1 cities',
    desiredOutcome: 'Reduced traffic congestion through localized incentives',
    currentReality: 'Centralized planning ignores micro-patterns',
    whyUnacceptable: 'Wasted human productivity and environmental degradation is ignored by current top-down approaches.',
    vision: 'A city where last-mile connectivity is managed by local hubs incentivized for efficiency.',
    proposedApproach: 'Decentralized urban mobility pods linked to major metro stations.',
    natures: ['System Reform', 'Product'],
    collaboration: 'Yes',
    status: 'approved',
    isFeatured: true,
    clearCount: 42,
    createdAt: new Date().toISOString(),
  }
];

export async function submitIdea(formData: Omit<IdeaSubmission, 'id' | 'status' | 'isFeatured' | 'clearCount' | 'createdAt'>) {
  const newIdea: IdeaSubmission = {
    ...formData,
    id: Math.random().toString(36).substring(7),
    status: 'approved', // Automatically approve for visibility in lab context
    isFeatured: false,
    clearCount: 0,
    createdAt: new Date().toISOString(),
  };

  mockIdeas.push(newIdea);
  
  // Simulated email trigger
  const adminEmail = 'rajash0509@gmail.com';
  console.log(`[EMAIL NOTIFICATION] To: ${adminEmail}. New submission received from ${newIdea.email} for category: ${newIdea.category}`);
  console.log(`[EMAIL NOTIFICATION] To: ${newIdea.email}. Thank you for your submission to India Accountability Lab.`);
  
  revalidatePath('/explore');
  return { success: true, id: newIdea.id };
}

export async function getIdeas(filters?: { category?: Category; onlyFeatured?: boolean }) {
  let ideas = [...mockIdeas];
  if (filters?.category && filters.category !== 'all' as any) {
    ideas = ideas.filter(i => i.category === filters.category);
  }
  if (filters?.onlyFeatured) {
    ideas = ideas.filter(i => i.isFeatured);
  }
  return ideas.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
}

export async function getIdeaById(id: string) {
  return mockIdeas.find(i => i.id === id);
}

export async function toggleFeatured(id: string) {
  const index = mockIdeas.findIndex(i => i.id === id);
  if (index !== -1) {
    mockIdeas[index].isFeatured = !mockIdeas[index].isFeatured;
  }
  revalidatePath('/explore');
}

export async function incrementClearCount(id: string) {
  const index = mockIdeas.findIndex(i => i.id === id);
  if (index !== -1) {
    mockIdeas[index].clearCount += 1;
  }
  revalidatePath(`/ideas/${id}`);
}

export async function runClarityCheck(text: string) {
  try {
    const result = await suggestImprovements({ text });
    return result.suggestions;
  } catch (error) {
    console.error('Clarity check failed:', error);
    return 'Analysis service temporarily unavailable. Please review your submission for clarity and tone manually.';
  }
}
