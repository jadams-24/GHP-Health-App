export interface HealthEvent {
  id: string;
  date: string;
  title: string;
  location: string;
  description: string;
}

export const EVENTS: HealthEvent[] = [
  {
    id: 'evt-1',
    date: '2026-05-15',
    title: 'Free Blood Pressure Screening',
    location: 'Flint Farmers Market, 300 E 1st St',
    description:
      'Walk-in blood pressure checks and heart health education. No appointment needed.',
  },
  {
    id: 'evt-2',
    date: '2026-05-22',
    title: 'Diabetes Prevention Workshop',
    location: 'GHP Office, 2171 S Linden Rd, Flint',
    description:
      'Learn about diabetes risk factors, healthy eating, and free A1C testing.',
  },
  {
    id: 'evt-3',
    date: '2026-06-05',
    title: 'Community Immunization Clinic',
    location: 'Brennan Senior Center, 3301 E Court St',
    description:
      'Free flu shots and routine immunizations for adults. Bring your ID and insurance card if available.',
  },
  {
    id: 'evt-4',
    date: '2026-06-18',
    title: "Women's Health Fair",
    location: 'Genesee Valley Center, 3341 S Linden Rd',
    description:
      'Preventive health screenings, wellness resources, and health education for women of all ages.',
  },
  {
    id: 'evt-5',
    date: '2026-07-10',
    title: 'Healthy Cooking Demo',
    location: 'Hasselbring Senior Center, 1002 Home Ave',
    description:
      'Free cooking demonstration featuring heart-healthy, budget-friendly recipes.',
  },
];
