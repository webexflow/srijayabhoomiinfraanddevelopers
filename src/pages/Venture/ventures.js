import suvignyaLogo from '../../assets/brand/ventures/suvignya-enclave.png';
import maruthiLogo from '../../assets/brand/ventures/maruthi-township.png';
import vihangaLogo from '../../assets/brand/ventures/vihanga.png';
import suvignyaPlan from '../../assets/images/venture-layouts/suvignya-vihanga-style-plan.png';
import suvignyaSourcePlan from '../../assets/images/venture-layouts/suvignya-document-plan.jpg';
import maruthiPlan from '../../assets/images/venture-layouts/maruthi-vihanga-style-plan.png';
import bhimaramImage from '../../assets/images/bhimaram/main-gate.jpg';
import layoutPreview from '../../assets/images/bhimaram/layout-preview.jpg';
import layoutPdf from '../../assets/images/bhimaram/Vihanga_Layout.pdf';
import brochureLocationMap from '../../assets/images/bhimaram/location-map.jpg';

export const ventures = [
  {
    slug: 'luxettipet',
    name: 'Suvignya Enclave',
    logo: suvignyaLogo,
    cardTitle: 'Suvignya Enclave',
    shortLabel: 'Suvignya Enclave — 63 plots',
    eyebrow: 'POTHEPALLE · LUXETTIPET MANDAL',
    cardBadge: 'DRAFT TECHNICAL LAYOUT',
    cardDescription: '63 plots across 19,455.59 sq yd in the draft technical layout.',
    heroDescription: 'The draft technical layout covers Pothepalle revenue village, Ankatpally Gram Panchayat, Luxettipet Mandal, Mancherial District.',
    highlights: [
      { label: 'Plots in draft plan', value: '63' },
      { label: 'Layout area', value: '19,455.59 sq yd' },
      { label: 'Draft TLP reference', value: '07/2026/WRO/W' },
    ],
    features: [
      'Plotted area: 11,652.96 sq yd. Open space: 1,945.56 sq yd (10%).',
      'Proposed 33-foot internal roads are shown on the layout.',
      'Road area: 5,857.07 sq yd (30.10%).',
      'The draft lists plots 28–38 as mortgage plots. The document requires completion of the stipulated works and conditions before an application for final layout approval.',
    ],
    directionsNote: 'Pothepalle revenue village, Ankatpally Gram Panchayat, Luxettipet Mandal.',
    directionsUrl: null,
    masterPlan: {
      title: 'Suvignya Enclave Draft Layout',
      subtitle: 'Draft Technical Layout Pattern No. 07/2026/WRO/W.',
      image: suvignyaPlan,
      sourceImage: suvignyaSourcePlan,
      enhanced: true,
    },
  },
  {
    slug: 'mandamarri',
    name: 'Maruthi Township',
    logo: maruthiLogo,
    cardTitle: 'Maruthi Township',
    shortLabel: 'Maruthi Township — 109 plots',
    eyebrow: 'LAXMIPUR · LUXETTIPET MANDAL',
    cardBadge: 'FINAL TECHNICAL LAYOUT',
    cardDescription: '109 residential plots across 36,658.16 sq yd in the final technical layout.',
    heroDescription: 'The final technical layout covers Survey No. 386/Part, Laxmipur Gram Panchayat, Luxettipet Mandal, Mancherial District.',
    highlights: [
      { label: 'Plots in final plan', value: '109' },
      { label: 'Layout area', value: '36,658.16 sq yd' },
      { label: 'Final TLP reference', value: '249/2023/W' },
    ],
    features: [
      'Plotted area: 21,262.12 sq yd. Open space reserved for parks: 3,668.72 sq yd (10.43%).',
      'Proposed 33-foot internal roads are shown on the layout.',
      'Road area: 11,727.32 sq yd (31.99%).',
      'The final technical layout permission is subject to the conditions in the DTCP proceedings.',
    ],
    directionsNote: 'Laxmipur Gram Panchayat, Luxettipet Mandal, Mancherial District.',
    directionsUrl: null,
    masterPlan: {
      title: 'Maruthi Township Final Layout',
      subtitle: 'Final Technical Layout Pattern No. 249/2023/W.',
      image: maruthiPlan,
      enhanced: true,
    },
  },
  {
    slug: 'bhimaram',
    name: 'Vihanga (Bhimaram)',
    logo: vihangaLogo,
    cardTitle: 'Vihanga (Bhimaram) · 24 acres',
    shortLabel: 'Vihanga (Bhimaram) — 24 acres',
    eyebrow: 'VIHANGA (BHIMARAM) · 24-ACRE PLOTTED COMMUNITY',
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
    masterPlan: {
      title: 'Vihanga (Bhimaram) Master Plan',
      subtitle:
        'Read plot boundaries, road labels, legend, and plot numbers across all 24 acres.',
      image: layoutPreview,
      pdf: layoutPdf,
      locationImage: brochureLocationMap,
      siteAllocation:
        '16 acres open plots · 4 acres planned resort · 4 acres planned cottages (250 sq yd)',
    },
    directionsNote: 'Site location link to be provided',
    directionsUrl: null,
    imageAlt: 'Stone entrance arch and landscaped main gate',
    imageCaption: 'Main gate illustration from the Vihanga brochure',
    image: bhimaramImage,
  },
];

export function getVentureBySlug(slug) {
  if (!slug) return null;
  return ventures.find((v) => v.slug === slug) || null;
}
