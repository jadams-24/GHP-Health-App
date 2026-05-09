export interface NewsArticle {
  id: string;
  category: string;
  headline: string;
  excerpt: string;
  date: string;
  url: string;
}

export const NEWS_ARTICLES: NewsArticle[] = [
  {
    id: 'news-1',
    category: 'Enrollment',
    headline: 'GHP Open Enrollment Now Available',
    excerpt:
      'Genesee Health Plan is accepting new enrollment applications for eligible Genesee County residents. Find out if you qualify for free or low-cost health coverage.',
    date: '2026-04-01',
    url: 'https://www.geneseehealthplan.org',
  },
  {
    id: 'news-2',
    category: 'Prevention',
    headline: 'New Diabetes Prevention Classes Starting in May',
    excerpt:
      'Free six-week diabetes prevention series open to community members at risk for Type 2 diabetes. Classes cover nutrition, exercise, and lifestyle changes.',
    date: '2026-03-28',
    url: 'https://www.geneseehealthplan.org',
  },
  {
    id: 'news-3',
    category: 'Community',
    headline: 'GHP Expands Dental Partnerships',
    excerpt:
      'Genesee Health Plan announces new partnerships with local dental providers to increase access to affordable dental care for members across the county.',
    date: '2026-03-15',
    url: 'https://www.geneseehealthplan.org',
  },
  {
    id: 'news-4',
    category: 'Wellness',
    headline: 'Spring Into Health: Walking Challenge',
    excerpt:
      'Join the GHP Spring Walking Challenge and log your steps for a chance to win wellness prizes. Open to all GHP members and their families.',
    date: '2026-03-10',
    url: 'https://www.geneseehealthplan.org',
  },
  {
    id: 'news-5',
    category: 'Immunizations',
    headline: 'Updated Vaccine Recommendations for 2026',
    excerpt:
      'Review the latest CDC vaccine recommendations and find free immunization clinics near you. Stay protected against flu, COVID-19, and more.',
    date: '2026-03-01',
    url: 'https://www.geneseehealthplan.org',
  },
];
