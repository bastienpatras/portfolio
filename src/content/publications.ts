import type { Publication } from '@/types';

export const publications: Publication[] = [
  {
    id: 'mandatory-disclosure',
    title: 'Mandatory Disclosure and Housing Market Dynamics',
    authors: ['Bastien Patras'],
    year: 2024,
    status: 'working-paper',
    venue: 'Sciences Po',
    abstract:
      'This paper studies how mandatory disclosure of energy performance affects housing market outcomes, using the 2021 reform that made Energy Performance Certificate (EPC) ratings legally binding and visible in all real-estate advertisements in France. Leveraging staggered implementation across neighboring countries and rich microdata on property listings, I combine quasi-experimental and market-wide evidence to study the effects of energy performance disclosure on housing prices. At the France\u2013Belgium border, mandatory disclosure induces a large and persistent price penalty of around 10 percentage points for energy-intensive dwellings. At the national level, energy inefficiency is consistently penalized across property types. Most strikingly, and contrary to the prediction of full unraveling, non-disclosure persists and is rewarded: listings without an EPC rating command a persistent premium of roughly 6 percentage points in the apartment market several years after the reform.',
    artifacts: [
      { type: 'pdf', url: '/papers/green-premium-disclosure-2025.pdf' },
      { type: 'code', url: 'https://github.com/bastienpatras/green-premium-disclosure' },
    ],
    tags: ['Mandatory-Disclosure', 'Housing-Markets', 'Energy-Economics', 'EPC', 'Unraveling', 'Cross-Border', 'France-Belgium'],
    relatedIds: ['silence-pays', 'rental-tension'],
    bibtex: `@unpublished{patras2025mandatory,
  title={Mandatory Disclosure and Housing Market Dynamics},
  author={Patras, Bastien},
  year={2025},
  note={Working Paper, Sciences Po}
}`,
    lastUpdated: '2025-09-22',
  },
  {
    id: 'silence-pays',
    title: 'Does Silence Pay? Mandatory Disclosure and Limited Attention in Housing Markets',
    authors: ['Bastien Patras'],
    year: 2025,
    status: 'working-paper',
    venue: 'Sciences Po',
    abstract:
      'Standard disclosure theory predicts that sellers of high-quality products always disclose, so buyers read silence as the lowest quality and unrated products should sell at or below disclosed poor ones. Yet after July 2021, when disclosed energy ratings became legally opposable in France, the price gap between unrated and disclosed inefficient listings widened by about 7% (apartments) and 3.5% (houses) on average across markets. We match listings from SeLoger, a major French housing platform, to the ADEME national registry of certified energy audits, which shows whether the seller holds a certificate, something no buyer can see. We use this information to build a Dye-like disclosure game with limited attention and extend it to renovation. Uninformed sellers shelter those who hide, and buyers differ in how sensitive they are to energy efficiency. Buyers also pay limited attention to silence and deduct only a small fraction of the energy cost the registry assigns to silent listings. Together, these components make silence profitable. Informed sellers with poor ratings may then stay silent rather than renovate, so we ask what subsidy it takes. Silence does not raise the subsidy a seller needs: she renovates once the subsidy covers her cost net of the rating premium. Our results show that, for a light renovation costing \u20ac250 per square metre, the state must cover at least 53% of the cost on average in apartment markets that need support (56% in house markets), because the rating premium repays only the rest. Needs vary widely across markets, so a uniform subsidy misfires in France: a grant set to reach the neediest market pays almost twice the median need, and one set at the median leaves half of the markets short.',
    artifacts: [
      { type: 'pdf', url: '/papers/silence-pays-2025.pdf' },
      { type: 'code', url: 'https://github.com/bastienpatras/structural-model-chapter-two' },
    ],
    tags: ['Mandatory-Disclosure', 'Housing-Markets', 'Information-Asymmetry', 'Unraveling', 'Energy-Economics', 'Structural-Estimation'],
    relatedIds: ['mandatory-disclosure', 'rental-tension'],
    bibtex: `@unpublished{patras2025silence,
  title={Does Silence Pay? Mandatory Disclosure and Limited Attention in Housing Markets},
  author={Patras, Bastien},
  year={2025},
  note={Working Paper, Sciences Po}
}`,
    lastUpdated: '2025-09-22',
  },
  {
    id: 'rental-tension',
    title: 'Non-Disclosure and Rental Market Tension: Descriptive Evidence',
    authors: ['Bastien Patras'],
    year: 2026,
    status: 'working-paper',
    venue: 'Sciences Po',
    abstract:
      'This paper presents descriptive evidence on the relationship between energy performance certificate non-disclosure and rental market tension in France. Using a listing-spell panel from SeLoger covering 2018Q1\u20132025Q4 (approximately 6.7 million spells), the analysis examines how seeker activity, time on market, and listing characteristics interact with the zone tendue regulatory framework and the July 2021 DPE reform.',
    artifacts: [
      { type: 'slides', url: '/papers/rental-tension-slides-2025.pdf' },
      { type: 'code', url: 'https://github.com/bastienpatras/rental-disclosure-tension' },
    ],
    tags: ['Rental-Markets', 'Non-Disclosure', 'Energy-Performance', 'Market-Tension', 'Housing-Policy'],
    relatedIds: ['mandatory-disclosure', 'silence-pays'],
    bibtex: `@unpublished{patras2025rental,
  title={Non-Disclosure and Rental Market Tension: Descriptive Evidence},
  author={Patras, Bastien},
  year={2025},
  note={Working Paper, Sciences Po}
}`,
    lastUpdated: '2025-09-22',
  },
];
