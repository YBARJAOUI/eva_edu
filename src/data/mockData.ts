export const students = [
  {
    id: 's1',
    name: 'Eleanor Vance',
    grade: 'Grade 11',
    course: 'AP Biology',
    avatar: 'https://picsum.photos/seed/eleanor/150/150',
    percentile: 'Top 10%',
    improvement: '+12%',
    competencies: [
      { label: 'Critical Analysis', score: 92 },
      { label: 'Scientific Method', score: 88 },
      { label: 'Data Visualization', score: 64 },
      { label: 'Term Memorization', score: 95 },
    ],
    recommendations: [
      'Suggest supplemental reading on photosynthesis cycles. Her last essay showed mastery of basic concepts but lacked depth in cellular respiration nuances.',
      'Pair with a "Peer Mentor" for the upcoming Genetics Lab to leverage her strong collaborative communication skills.'
    ]
  },
  {
    id: 's2',
    name: 'Marcus Johnson',
    grade: 'Grade 11',
    course: 'AP Biology',
    avatar: 'https://picsum.photos/seed/marcus/150/150',
    percentile: 'Top 25%',
    improvement: '+5%',
    competencies: [
      { label: 'Critical Analysis', score: 78 },
      { label: 'Scientific Method', score: 82 },
      { label: 'Data Visualization', score: 90 },
      { label: 'Term Memorization', score: 75 },
    ],
    recommendations: [
      'Review flashcards for Term Memorization. He struggles with specific terminology during oral assessments.',
      'Encourage him to lead the data visualization portion of the next group project.'
    ]
  },
  {
    id: 's3',
    name: 'Sophia Chen',
    grade: 'Grade 11',
    course: 'AP Biology',
    avatar: 'https://picsum.photos/seed/sophia/150/150',
    percentile: 'Top 5%',
    improvement: '+18%',
    competencies: [
      { label: 'Critical Analysis', score: 98 },
      { label: 'Scientific Method', score: 95 },
      { label: 'Data Visualization', score: 92 },
      { label: 'Term Memorization', score: 99 },
    ],
    recommendations: [
      'Ready for advanced independent study. Consider providing college-level material on molecular genetics.',
      'Excellent performance across the board.'
    ]
  }
];

export const evaluations = [
  { id: 'e1', title: 'Midterm Review: Polynomials', time: 'Last edited 2h ago', status: 'DRAFT', color: 'bg-amber-100 text-amber-800' },
  { id: 'e2', title: 'Chemical Bonding Mastery', time: 'Assigned to 3 Classes', status: 'ACTIVE', color: 'bg-emerald-100 text-emerald-800' },
  { id: 'e3', title: 'Literary Analysis: Modernism', time: 'Completed Sep 12', status: 'COMPLETED', color: 'bg-surface-low text-on-surface-variant' }
];
