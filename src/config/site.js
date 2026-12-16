const officeMobile = '7671044648';

export const siteConfig = {
  brand: {
    name: 'Sri Jayabhoomi',
    subtitle: 'INFRA DEVELOPERS',
    fullName: 'Sri Jayabhoomi Infra Developers',
    region: 'Mancherial Area',
    tagline:
      'Residential open plots and planned plotted developments across the Mancherial area.',
  },
  navLinks: [
    { label: 'HOME', to: '/' },
    { label: 'OUR VENTURES', to: '/venture' },
    { label: 'ABOUT US', to: '/about' },
    { label: 'CONTACT', to: '/contact' },
  ],
  headerCta: {
    label: 'BOOK A SITE VISIT',
    to: '/contact',
  },
  contact: {
    phoneDisplay: '+91 ' + officeMobile,
    phoneHref: 'tel:+91' + officeMobile,
    whatsappDisplay: '+91 ' + officeMobile,
    whatsappHref: 'https://wa.me/91' + officeMobile,
    emailDisplay: 'srijayabhoomiinfradevelopers@gmail.com',
    emailHref: 'mailto:srijayabhoomiinfradevelopers@gmail.com',
    addressDisplay: '2nd floor, Mall of Mancherial (MOM) Complex, Mancherial - Luxettipet Highway',
    hoursDisplay: '10 AM - 6 PM',
    mapQuery: 'Mall of Mancherial, Mancherial, Telangana',
  },
  socialLinks: [
    {
      label: 'Instagram',
      href: 'https://www.instagram.com/srijayabhoomiinfradevelopers?avpt=MTNhZ2N1Z3p5ZTlkcQ==',
      ariaLabel: 'Sri Jayabhoomi Instagram',
    },
    {
      label: 'Facebook',
      href: 'https://www.facebook.com/profile.php?id=61586546498001',
      ariaLabel: 'Sri Jayabhoomi Facebook',
    },
  ],
  footer: {
    copyright: 'Sri Jayabhoomi Infra Developers · Mancherial Area',
    note: 'Plotted Developments · Mancherial',
  },
};
