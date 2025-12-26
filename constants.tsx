
import { ArtCategory, CardStyle } from './types';

export const CATEGORY_STYLES: Record<ArtCategory, CardStyle> = {
  [ArtCategory.VISUAL]: {
    primary: '#f43f5e',
    secondary: '#fbbf24',
    accent: '#881337',
    gradient: 'from-rose-500 via-amber-400 to-rose-700'
  },
  [ArtCategory.PERFORMING]: {
    primary: '#8b5cf6',
    secondary: '#ec4899',
    accent: '#4c1d95',
    gradient: 'from-violet-600 via-pink-500 to-indigo-800'
  },
  [ArtCategory.LITERARY]: {
    primary: '#06b6d4',
    secondary: '#10b981',
    accent: '#164e63',
    gradient: 'from-cyan-500 via-emerald-500 to-blue-900'
  },
  [ArtCategory.DIGITAL]: {
    primary: '#3b82f6',
    secondary: '#a855f7',
    accent: '#1e3a8a',
    gradient: 'from-blue-600 via-purple-600 to-fuchsia-900'
  },
  [ArtCategory.GENERAL]: {
    primary: '#f97316',
    secondary: '#ef4444',
    accent: '#7c2d12',
    gradient: 'from-orange-500 via-red-500 to-yellow-600'
  }
};
