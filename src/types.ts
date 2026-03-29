export type Category = 'Work' | 'Personal' | 'Ideas' | 'Urgent' | 'All';

export interface Note {
  id: string;
  title: string;
  content: string;
  category: Category;
  color: string;
  isPinned: boolean;
  updatedAt: number;
}

export const CATEGORY_COLORS: Record<Exclude<Category, 'All'>, string> = {
  Work: '#3b82f6', // blue-500
  Personal: '#10b981', // emerald-500
  Ideas: '#f59e0b', // amber-500
  Urgent: '#ef4444', // red-500
};

export interface AppSettings {
  appName: string;
  appLogo: string | null; // Base64 string or null for default icon
}
