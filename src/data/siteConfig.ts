export interface NavItem {
  label: string;
  id: string;
  route?: string;
}

export const SITE_CONFIG = {
  companyName: 'DashRudhra',
  tagline: 'Practical automation and software for small businesses.',
  copyrightYear: 2026,
  /**
   * Toggle to true once founder/team photographs and verified bios are ready,
   * or leave true to show the restrained future-ready placeholder slots.
   */
  showTeamPlaceholders: true,
  /**
   * Populate verified contact details when available.
   * Empty strings render clean, honest placeholders.
   */
  contact: {
    emailPlaceholder: 'dashrudratechorg@gmail.com',
    phonePlaceholder: 'Direct line — to be published',
    locationPlaceholder: 'Serving small businesses',
    verifiedEmail: 'dashrudratechorg@gmail.com',
    verifiedPhone: '',
  },
  socialPlaceholders: [
    { label: 'LinkedIn', href: '' },
    { label: 'X / Twitter', href: '' },
    { label: 'GitHub', href: '' },
  ],
  navItems: [
    { label: 'Home', id: 'home', route: '/' },
    { label: 'About', id: 'about' },
    { label: 'What We Do', id: 'what-we-do' },
    { label: 'Our Work', id: 'work' },
    { label: 'Contact', id: 'contact', route: '/contact' },
  ] as NavItem[],
};
