export interface VideoInfo {
  youtubeId: string;
  title: string;
  channel?: string;
  duration?: string;
}

export interface ProgramInfo {
  badge: string;
  title: string;
  description: string;
  url: string;
}

export interface Topic {
  id: string;
  name: string;
  icon: string;
  tileColor: string;
  description: string;
  featuredVideo: VideoInfo;
  moreVideos: VideoInfo[];
  tips: string[];
  program: ProgramInfo;
}

export const TOPICS: Topic[] = [
  {
    id: 'heart-health',
    name: 'Heart Health',
    icon: 'heart',
    tileColor: '#E8F0FE',
    description: 'Learn how to keep your heart strong and healthy.',
    featuredVideo: {
      youtubeId: 'oc4MBg96SYU',
      title: 'Understanding Blood Pressure',
      channel: 'American Heart Association',
      duration: '3:12',
    },
    moreVideos: [
      { youtubeId: 'hXA4fFMN0RI', title: 'Signs of a Heart Attack' },
      { youtubeId: 'fSHCUVTWBbI', title: 'Cholesterol Explained' },
      { youtubeId: 'tsWsLgaBqVA', title: 'Heart-Healthy Diet Tips' },
    ],
    tips: [
      'Check your blood pressure regularly at home or at a pharmacy.',
      'Eat more fruits, vegetables, and whole grains every day.',
      'Walk for at least 30 minutes most days of the week.',
      'Reduce sodium intake to under 2,300 mg per day.',
      'Know your cholesterol numbers and talk to your doctor about them.',
    ],
    program: {
      badge: 'heart',
      title: 'Heart Health Screenings',
      description:
        'Free blood pressure and cholesterol screenings at GHP community events. No appointment needed.',
      url: 'https://www.geneseehealthplan.org',
    },
  },
  {
    id: 'dental-health',
    name: 'Dental Health',
    icon: 'medical',
    tileColor: '#FFF3E0',
    description: 'Tips for a healthy smile and strong teeth.',
    featuredVideo: {
      youtubeId: 'YOwJsKQAL6c',
      title: 'Brushing and Flossing Basics',
      channel: 'Dental Health Foundation',
      duration: '4:05',
    },
    moreVideos: [
      { youtubeId: 'KeKfFPmByNY', title: 'Why Dental Checkups Matter' },
      { youtubeId: 'WpSm6GMMQZ8', title: 'Nutrition for Healthy Teeth' },
      { youtubeId: 'gnW3fLJwtps', title: 'Gum Disease Warning Signs' },
    ],
    tips: [
      'Brush your teeth twice daily for at least two minutes each time.',
      'Floss at least once a day to remove plaque between teeth.',
      'Visit the dentist every six months for a checkup and cleaning.',
      'Limit sugary snacks and drinks to protect your enamel.',
      'Replace your toothbrush every three months or when bristles fray.',
    ],
    program: {
      badge: 'medical',
      title: 'Dental Assistance Program',
      description:
        'GHP helps connect members with affordable dental care providers in Genesee County.',
      url: 'https://www.geneseehealthplan.org',
    },
  },
  {
    id: 'womens-health',
    name: "Women's Health",
    icon: 'female',
    tileColor: '#FCE4EC',
    description: 'Preventive care and wellness for women.',
    featuredVideo: {
      youtubeId: 'aTLiKMIi1Gk',
      title: "Women's Preventive Health Guide",
      channel: 'Health Education',
      duration: '5:20',
    },
    moreVideos: [
      { youtubeId: 'SJqoTjGVSGY', title: 'Mammogram Screening Guide' },
      { youtubeId: 'kIFoMp5rVB4', title: 'Understanding Cervical Health' },
      { youtubeId: 'dAOE3k9mHhU', title: 'Prenatal Care Basics' },
    ],
    tips: [
      'Schedule an annual well-woman exam with your provider.',
      'Stay current on mammogram screenings starting at age 40.',
      'Know your family health history and share it with your doctor.',
      'Maintain a balanced diet rich in calcium and iron.',
      'Practice stress management through exercise, rest, or meditation.',
    ],
    program: {
      badge: 'ribbon',
      title: "Women's Health Initiative",
      description:
        "GHP provides resources and referrals for women's preventive care services in the community.",
      url: 'https://www.geneseehealthplan.org',
    },
  },
  {
    id: 'nutrition',
    name: 'Nutrition',
    icon: 'nutrition',
    tileColor: '#E8F5E9',
    description: 'Eat well on any budget with simple healthy choices.',
    featuredVideo: {
      youtubeId: 'fqhYBTg73fw',
      title: 'Building a Balanced Plate',
      channel: 'Nutrition Basics',
      duration: '4:30',
    },
    moreVideos: [
      { youtubeId: 'Y_aYm1gAskI', title: 'Reading Nutrition Labels' },
      { youtubeId: 'L_0xOR4D3vA', title: 'Meal Prep on a Budget' },
      { youtubeId: 'wWGulz6tBXM', title: 'Healthy Snacking Ideas' },
    ],
    tips: [
      'Fill half your plate with fruits and vegetables at every meal.',
      'Choose whole grains like brown rice and whole wheat bread.',
      'Drink water instead of sugary beverages throughout the day.',
      'Plan your meals ahead of time to eat healthier and save money.',
      'Watch your portion sizes — use a smaller plate to help.',
    ],
    program: {
      badge: 'nutrition',
      title: 'Nutrition Education',
      description:
        'Free nutrition workshops and healthy cooking classes for GHP members and the community.',
      url: 'https://www.geneseehealthplan.org',
    },
  },
  {
    id: 'mental-health',
    name: 'Mental Health',
    icon: 'happy',
    tileColor: '#EDE7F6',
    description: 'Your mental health matters just as much as your physical health.',
    featuredVideo: {
      youtubeId: 'DxIDKZHW3-E',
      title: 'Understanding Mental Health',
      channel: 'Mental Health Foundation',
      duration: '3:45',
    },
    moreVideos: [
      { youtubeId: 'bG3J40dGgGY', title: 'Managing Stress and Anxiety' },
      { youtubeId: 'zt4sOjWwV3M', title: 'When to Seek Help' },
      { youtubeId: 'inpok4MKVLM', title: 'Mindfulness for Beginners' },
    ],
    tips: [
      'Talk to someone you trust when you feel overwhelmed or sad.',
      'Aim for seven to nine hours of sleep each night.',
      'Stay physically active — even a short walk can boost your mood.',
      'Limit screen time before bed to improve sleep quality.',
      'Practice deep breathing or meditation when you feel stressed.',
    ],
    program: {
      badge: 'happy',
      title: 'Behavioral Health Support',
      description:
        'GHP connects members with mental health professionals and local support groups.',
      url: 'https://www.geneseehealthplan.org',
    },
  },
  {
    id: 'diabetes',
    name: 'Diabetes',
    icon: 'water',
    tileColor: '#FFF8E1',
    description: 'Understand, prevent, and manage diabetes.',
    featuredVideo: {
      youtubeId: 'wZAjVQWbMlE',
      title: 'Diabetes Prevention Basics',
      channel: 'CDC',
      duration: '4:15',
    },
    moreVideos: [
      { youtubeId: 'TFTm1FMf-mU', title: 'Understanding A1C Levels' },
      { youtubeId: 'aCohGV-kxxY', title: 'Diabetic-Friendly Meals' },
      { youtubeId: '3m1HFPkBk7c', title: 'Exercise and Blood Sugar' },
    ],
    tips: [
      'Monitor your blood sugar as recommended by your doctor.',
      'Choose foods that are low on the glycemic index.',
      'Stay active with at least 150 minutes of exercise per week.',
      'Take all medications exactly as prescribed by your provider.',
      'Check your feet daily for cuts, sores, or changes in color.',
    ],
    program: {
      badge: 'water',
      title: 'Diabetes Prevention Program',
      description:
        'Free diabetes risk assessments and prevention classes for the community.',
      url: 'https://www.geneseehealthplan.org',
    },
  },
  {
    id: 'immunizations',
    name: 'Immunizations',
    icon: 'fitness',
    tileColor: '#E3F2FD',
    description: 'Stay up to date on vaccines to protect yourself and others.',
    featuredVideo: {
      youtubeId: 'rb7TVW77ZCs',
      title: 'Why Vaccines Matter',
      channel: 'Public Health',
      duration: '3:55',
    },
    moreVideos: [
      { youtubeId: 'OGzQOPNwWjg', title: 'Flu Shot Facts' },
      { youtubeId: 'z06WRGp3Hxo', title: 'COVID-19 Vaccine Updates' },
      { youtubeId: 'I_eCPaFfRbI', title: 'Childhood Immunization Schedule' },
    ],
    tips: [
      'Keep your vaccination records up to date and in a safe place.',
      'Get a flu shot every year, ideally before flu season starts.',
      'Ask your doctor about recommended booster shots for your age.',
      'Vaccines are safe, well-tested, and protect your whole community.',
      'Stay current on immunizations to protect those around you.',
    ],
    program: {
      badge: 'fitness',
      title: 'Immunization Clinics',
      description:
        'GHP sponsors free vaccination events throughout Genesee County year-round.',
      url: 'https://www.geneseehealthplan.org',
    },
  },
  {
    id: 'vision',
    name: 'Vision',
    icon: 'eye',
    tileColor: '#E0F7FA',
    description: 'Protect your eyesight with regular care and healthy habits.',
    featuredVideo: {
      youtubeId: 'mSN3sMnR74Y',
      title: 'Protecting Your Eye Health',
      channel: 'Vision Care',
      duration: '3:30',
    },
    moreVideos: [
      { youtubeId: 'b700fGRp0ic', title: 'Signs You Need Glasses' },
      { youtubeId: 'So78EgUDG3s', title: 'Understanding Glaucoma' },
      { youtubeId: 'EKH11ZBnHFQ', title: 'Screen Time and Eye Strain' },
    ],
    tips: [
      'Get a comprehensive eye exam every one to two years.',
      'Wear sunglasses that block 100% of UV rays when outdoors.',
      'Follow the 20-20-20 rule: every 20 minutes, look 20 feet away for 20 seconds.',
      'Eat foods rich in omega-3 fatty acids and vitamin A for eye health.',
      'Never sleep in your contact lenses unless approved by your eye doctor.',
    ],
    program: {
      badge: 'eye',
      title: 'Vision Care Resources',
      description:
        'GHP helps members access affordable eye exams and eyewear in the community.',
      url: 'https://www.geneseehealthplan.org',
    },
  },
];

export function getTopicById(id: string): Topic | undefined {
  return TOPICS.find((topic) => topic.id === id);
}
