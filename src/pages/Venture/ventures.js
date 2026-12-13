import luxettipetImage from '../../assets/images/placeholders/luxettipet.jpg';
import mandamarriImage from '../../assets/images/placeholders/mandamarri.jpg';
import bhimaramImage from '../../assets/images/placeholders/bhimaram.jpg';
import roadImage from '../../assets/images/placeholders/road.jpg';

export const ventures = [
  {
    slug: 'luxettipet',
    name: 'Luxettipet',
    cardTitle: 'Luxettipet',
    shortLabel: 'Luxettipet — Open Plots',
    eyebrow: 'LUXETTIPET CORRIDOR',
    cardBadge: 'LUXETTIPET CORRIDOR',
    cardDescription:
      'Residential open plots with paved road entry and clear site boundaries in the Luxettipet corridor.',
    heroDescription:
      'Residential open plots with paved road entry, surveyed plot boundaries, and direct site access along the Luxettipet corridor.',
    highlights: [
      { label: 'Development Type', value: 'Residential Open Plots' },
      { label: 'Site Access', value: 'Paved Road Entry' },
      { label: 'Demarcation', value: 'Surveyed Plot Boundaries' },
    ],
    features: [
      'Paved internal approach road connecting to the Luxettipet corridor',
      'Physical survey stones and clearly marked plot boundaries',
      'Leveled open plot parcels ready for guided on-site inspection',
      'Layout plan and boundary measurements available for review',
    ],
    directionsNote: 'Site location link to be provided',
    directionsUrl: null,
    imageAlt: 'Luxettipet residential open plots entrance and paved internal road',
    image: luxettipetImage,
  },
  {
    slug: 'mandamarri',
    name: 'Mandamarri',
    cardTitle: 'Mandamarri',
    shortLabel: 'Mandamarri — Open Plots',
    eyebrow: 'MANDAMARRI CORRIDOR',
    cardBadge: 'MANDAMARRI CORRIDOR',
    cardDescription:
      'Residential open plots positioned along the Mandamarri corridor with internal road infrastructure.',
    heroDescription:
      'Residential open plots positioned along the Mandamarri corridor with wide internal road infrastructure and demarcated boundaries.',
    highlights: [
      { label: 'Development Type', value: 'Residential Open Plots' },
      { label: 'Infrastructure', value: 'Internal Paved Roads' },
      { label: 'Verification', value: 'On-Ground Site Tours' },
    ],
    features: [
      'Positioned along the active Mandamarri residential corridor',
      'Wide internal paved avenue and boundary curbing',
      'Clear plot demarcation for straightforward in-person inspection',
      'Direct sales team assistance for layout review and site visits',
    ],
    directionsNote: 'Site location link to be provided',
    directionsUrl: null,
    imageAlt: 'Mandamarri residential open plots with paved avenue and demarcated boundaries',
    image: mandamarriImage,
  },
  {
    slug: 'bhimaram',
    name: 'Bhimaram',
    cardTitle: 'Bhimaram · 24 acres',
    shortLabel: 'Bhimaram — 24 acres',
    eyebrow: 'BHIMARAM · 24-ACRE PLOTTED COMMUNITY',
    cardBadge: '24 ACRES · 250 SQ YD PLOTS',
    cardDescription:
      'Open plots with a planned resort and planned cottages on 250 sq yd plots.',
    heroDescription:
      'A 24-acre development combining residential open plots with dedicated parcels for a planned resort and planned cottages.',
    isFlagship: true,
    acreageBreakdown: [
      { value: '4 acres', label: 'Planned resort' },
      { value: '4 acres', label: 'Planned cottages on 250 sq yd plots' },
      { value: '16 acres', label: 'Open plots' },
    ],
    resortAmenities: [
      'Swimming pool',
      'Rain dance area',
      'Convention hall',
      'Party area',
      'Meditation hall',
      'Food court',
    ],
    siteViews: [
      {
        id: 'aerial',
        alt: 'Aerial view of Mancherial-area plotted land parcels and internal road grid',
        caption:
          'Illustrative aerial view of plotted land and an internal road network.',
        image: bhimaramImage,
      },
      {
        id: 'avenue',
        alt: 'Paved internal avenue and plot demarcation',
        caption:
          'Illustration of an internal road and plot boundaries.',
        image: roadImage,
      },
      {
        id: 'frontage',
        alt: 'Site frontage and leveled open plot parcels',
        caption:
          'Illustration of open plots along a paved road.',
        image: luxettipetImage,
      },
    ],
    masterPlan: {
      title: 'Bhimaram Master Plan',
      subtitle:
        'Read plot boundaries, road labels, legend, and plot numbers across all 24 acres.',
      placeholderTitle: 'Approved layout plan to be provided',
      placeholderDescription:
        'Supplied Bhimaram master plan with full legend, boundaries, road labels, and plot numbers will render here without cropping.',
      footerNote: 'Site directions and plan download available when supplied',
      siteAllocation:
        '16 acres open plots · 4 acres planned resort · 4 acres planned cottages (250 sq yd)',
    },
    directionsNote: 'Site location link to be provided',
    directionsUrl: null,
    imageAlt: 'Panoramic aerial view of Bhimaram 24-acre development',
    image: bhimaramImage,
  },
];

export function getVentureBySlug(slug) {
  if (!slug) return null;
  return ventures.find((v) => v.slug === slug) || null;
}
