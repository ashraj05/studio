export const CATEGORIES = [
  'Politics & Policy Design',
  'Governance & Accountability',
  'Bureaucracy & Public Service Delivery',
  'Law, Justice & Policing',
  'Civic Sense & Public Behaviour',
  'Education (School / Higher / Skills)',
  'Child Development & Parenting',
  'Mental Health & Addiction',
  'Physical Health & Nutrition',
  'Employment & Job Creation',
  'Entrepreneurship & MSMEs',
  'Economy & Productivity',
  'Poverty & Inequality',
  'Water Systems',
  'Air Quality',
  'Food Systems & Agriculture',
  'Environment & Biodiversity',
  'Urban Infrastructure & Cities',
  'Technology, AI & Ethics',
  'Media, Narrative & Misinformation',
  'Youth, Attention & Dopamine',
  'Family Structure & Values',
  'Human Behaviour & Consciousness',
] as const;

export const BACKGROUND_FIELDS = [
  'Student',
  'Professional',
  'Academic/Researcher',
  'Government Official',
  'Social Worker',
  'Entrepreneur',
  'Retired',
  'Other',
] as const;

export const IDEA_NATURES = [
  'Policy',
  'Product',
  'System Reform',
  'Cultural Shift',
  'Education',
  'Mixed',
] as const;

export type Category = (typeof CATEGORIES)[number];
export type BackgroundField = (typeof BACKGROUND_FIELDS)[number];
export type IdeaNature = (typeof IDEA_NATURES)[number];

export interface IdeaSubmission {
  id: string;
  name?: string;
  email: string;
  backgroundField: BackgroundField;
  category: Category;
  targetGroup: string;
  desiredOutcome: string;
  currentReality: string;
  whyUnacceptable: string;
  vision: string;
  proposedApproach: string;
  natures: IdeaNature[];
  collaboration: 'Yes' | 'Yes with credit' | 'No';
  status: 'pending' | 'approved' | 'rejected';
  isFeatured: boolean;
  clearCount: number;
  createdAt: string;
}