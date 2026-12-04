export interface NavItem {
  label: string;
  id: string;
  route?: string;
}

export interface FounderProfile {
  id: string;
  name: string;
  role: string;
  phoneDisplay: string;
  phoneHref: string;
  linkedinUrl: string;
  photoSrc: string;
  photoPosition: string;
}

export const SITE_CONFIG = {
  companyName: 'DashRudhra',
  tagline: 'Practical automation and software for small businesses.',
  copyrightYear: 2026,
  showTeamSection: true,
  contact: {
    verifiedEmail: 'dashrudratechorg@gmail.com',
    phones: [
      {
        label: 'Dhanuja K S E (CEO)',
        display: '+91 89397 22569',
        href: 'tel:+918939722569',
      },
      {
        label: 'Siva Sanjay Muthu T (CTO)',
        display: '+91 74488 81750',
        href: 'tel:+917448881750',
      },
    ],
    locationNote: 'Serving small businesses',
  },
  socialLinks: [
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/dash-rudra-65611344b/',
    },
    {
      label: 'X / Twitter',
      href: '',
    },
  ],
  founders: [
    {
      id: 'dhanuja-kse',
      name: 'Dhanuja K S E',
      role: 'CEO',
      phoneDisplay: '+91 89397 22569',
      phoneHref: 'tel:+918939722569',
      linkedinUrl: 'https://www.linkedin.com/in/dhanuja-kse/',
      photoSrc: '/founders/dhanuja-kse.jpg',
      photoPosition: 'center 16%',
    },
    {
      id: 'siva-sanjay-muthu',
      name: 'Siva Sanjay Muthu T',
      role: 'CTO',
      phoneDisplay: '+91 74488 81750',
      phoneHref: 'tel:+917448881750',
      linkedinUrl: 'https://www.linkedin.com/in/siva-sanjay-muthu-t-823318304/',
      photoSrc: '/founders/siva-sanjay-muthu.jpg',
      photoPosition: 'center 18%',
    },
  ] as FounderProfile[],
  navItems: [
    { label: 'Home', id: 'home', route: '/' },
    { label: 'About', id: 'about' },
    { label: 'What We Do', id: 'what-we-do' },
    { label: 'Our Work', id: 'work' },
    { label: 'Contact', id: 'contact', route: '/contact' },
  ] as NavItem[],
};
