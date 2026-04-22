import avatar from '../assets/images/avatar.jpg';
import type { SiteConfig } from '../types';

const siteConfig: SiteConfig = {
    website: 'https://carabradley.net',
    avatar: {
        src: avatar,
        alt: 'Cara Bradley'
    },
    title: 'Cara Bradley',
    subtitle: '',
    description: "The world doesn't need more self-help. It needs us awake.",
    image: {
        src: '/og-image.jpg',
        alt: 'Cara Bradley — Mind-Body Teacher and Author'
    },
    headerNavLinks: [
        { text: 'Home', href: '/' },
        { text: 'Writing', href: '/writing' },
        { text: 'Coaching', href: '/coaching' },
        { text: 'Speaking', href: '/speaking' },
        { text: 'Resources', href: '/teaching' },
        { text: 'About', href: '/about' },
        { text: 'Contact', href: '/contact' }
    ],
    footerNavLinks: [
        { text: 'About', href: '/about' },
        { text: 'Contact', href: '/contact' },
        { text: 'Book', href: '/book' },
        { text: 'Writing', href: '/writing' }
    ],
    socialLinks: [
        { text: 'Substack', href: 'https://carabradley.substack.com' },
        { text: 'Instagram', href: 'https://www.instagram.com/carabradleylife/' },
        { text: 'LinkedIn', href: 'https://www.linkedin.com/in/carabradley/' },
        { text: 'YouTube', href: 'https://www.youtube.com/user/cmbradley64' }
    ],
    hero: {
        title: 'Feel strong, calm, and clear in a chaotic world.',
        text: "The world doesn't need more self-help. It needs us awake.",
        actions: []
    },
    postsPerPage: 8,
    projectsPerPage: 8
};

export default siteConfig;