import { JournalArticle } from '@/types';

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    id: 'journal-1',
    title: 'The Art of Cantilevered Modernism in Hillside Architecture',
    category: 'Architectural Philosophy',
    readTime: '6 min read',
    publishedDate: 'July 24, 2026',
    summary:
      'How structural steel engineering allows ultra-luxury residences to defy gravity above steep mountain slopes and ocean bluffs.',
    image:
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
    author: {
      name: 'Henrik Vane',
      role: 'Principal Architectural Critic',
      avatar:
        'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    },
  },
  {
    id: 'journal-2',
    title: 'Off-Market Acquisitions: The Sovereign Playbook for Trophy Assets',
    category: 'Market Intelligence',
    readTime: '8 min read',
    publishedDate: 'July 18, 2026',
    summary:
      'Inside the discreet world of ultra-high-net-worth real estate transactions where luxury homes never hit public listings.',
    image:
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80',
    author: {
      name: 'Elena Rostova',
      role: 'Managing Partner, Sovereign Advisory',
      avatar:
        'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=200&q=80',
    },
  },
  {
    id: 'journal-3',
    title: 'Biophilic Luxury: Integrating Microgrids & Indoor Rainforests',
    category: 'Sustainable Luxury',
    readTime: '5 min read',
    publishedDate: 'July 11, 2026',
    summary:
      'Combining zero-carbon solar energy storage with micro-climate humidity control for residential wellness sanctuaries.',
    image:
      'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1200&q=80',
    author: {
      name: 'Dr. Marcus Thorne',
      role: 'Head of Environmental Innovation',
      avatar:
        'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    },
  },
];
