/**
 * Site-wide settings and navigation. Most routine edits happen here,
 * in src/content/news/ or in src/content/pages/.
 */

export const site = {
  title: 'Werner Herzog Foundation',
  author: 'Werner Herzog',
  lang: 'en',
  description:
    'Preservation, conservation and distribution of the cultural heritage of the cinematic and literary works of Werner Herzog for the general public in behoof of science, art and culture.',
  /** Homepage intro text and button */
  intro: {
    text: 'Preservation, conservation and distribution of the cultural heritage of the cinematic and literary works of Werner Herzog for the general public in behoof of science, art and culture.',
    button: { label: 'More about the Foundation', href: '/werner-herzog-stiftung-zweck/' },
  },
  /** E-mail address for the "Send E-Mail" button on the Contact page. */
  contactEmail: '',
  languages: [
    { label: 'DE', href: '/de/' },
    { label: 'EN', href: '/' },
  ],
  footer: {
    copyrightYear: 2015,
    credits: [
      { prefix: 'Website by', label: 'NETLITE® Media', href: 'http://www.netlite-media.de' },
      { prefix: 'Webmaster', label: 'TSMI', href: 'http://www.ts-mi.net' },
    ],
    legal: [
      { label: 'Impressum', href: '/impressum/' },
      { label: 'Datenschutz', href: '/datenschutz/' },
    ],
    instagram: 'https://www.instagram.com/wernerherzogofficial/',
  },
};

export type NavItem = { label: string; href?: string; children?: NavItem[] };

export const nav: NavItem[] = [
  {
    label: 'The Foundation',
    children: [
      { label: 'The Founder', href: '/werner-herzog-stiftung-stifter/' },
      { label: 'Purpose', href: '/werner-herzog-stiftung-zweck/' },
      { label: 'Governing Body', href: '/werner-herzog-stiftung-organe/' },
      { label: 'Civil-law Foundation with Legal Capacity', href: '/werner-herzog-stiftung-gemeinnuetzigkeit/' },
    ],
  },
  { label: 'News', href: '/werner-herzog-stiftung-news/' },
  { label: 'Award', href: '/werner-herzog-stiftung-filmpreis/' },
  {
    label: 'Partner',
    children: [
      { label: 'Film Archive Munich', href: '/werner-herzog-stiftung-partner-filmmuseum/' },
      { label: 'Stiftung Deutsche Kinemathek', href: '/werner-herzog-stiftung-partner-kinemathek/' },
    ],
  },
  { label: 'Contact', href: '/werner-herzog-stiftung-kontakt/' },
];

/**
 * Subpages. Their content was not in the saved homepage, so each one
 * renders a placeholder until src/content/pages/<slug>.md exists (see README).
 * The News page (src/content/news/), the Award pages (src/content/awards/) and the
 * Governing Body (src/content/board.yaml) have their own templates and are not listed here.
 * Slugs match the current site's URLs (without .html).
 */
export const subpages: { slug: string; title: string }[] = [
  { slug: 'werner-herzog-stiftung-stifter', title: 'The Founder' },
  { slug: 'werner-herzog-stiftung-zweck', title: 'Purpose' },
  { slug: 'werner-herzog-stiftung-gemeinnuetzigkeit', title: 'Civil-law Foundation with Legal Capacity' },
  { slug: 'werner-herzog-stiftung-partner-filmmuseum', title: 'Film Archive Munich' },
  { slug: 'werner-herzog-stiftung-partner-kinemathek', title: 'Stiftung Deutsche Kinemathek' },
  { slug: 'werner-herzog-stiftung-kontakt', title: 'Contact' },
  { slug: 'impressum', title: 'Impressum' },
  { slug: 'datenschutz', title: 'Datenschutz' },
  { slug: 'de', title: 'Werner Herzog Stiftung (Deutsch)' },
];
