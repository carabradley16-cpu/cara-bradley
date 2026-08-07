import avatar from '../assets/images/avatar.jpg';
import type { SiteConfig } from '../types';

const siteConfig: SiteConfig = {
    website: 'https://carabradley.net',
    avatar: { src: avatar, alt: 'Cara Bradley' },
    title: 'Cara Bradley',
    subtitle: '',
    description: "The world doesn't need more self-help. It needs us awake.",
    image: { src: '/og-image.jpg', alt: 'Cara Bradley — Mind-Body Teacher and Author' },
    headerNavLinks: [
        { text: 'Home', href: '/' },
        { text: 'About', href: '/about' },
        { text: 'Writing', href: '/writing' },
        { text: 'Watch & Listen', href: '/listen-and-watch' },
        { text: 'Coaching', href: '/coaching' },
        { text: 'Speaking', href: '/speaking' },
        { text: 'Resources', href: '/teaching' },
        { text: 'Contact', href: '/contact' }
    ],
    footerNavLinks: [
        { text: 'About', href: '/about' },
        { text: 'Contact', href: '/contact' },
        { text: 'Book', href: '/book' },
        { text: 'Writing', href: '/writing' },
        { text: 'Watch & Listen', href: '/listen-and-watch' }
    ],
    socialLinks: [
        { text: 'Substack', href: 'https://carabradley.substack.com' },
        { text: 'Instagram', href: 'https://www.instagram.com/carabradleylife/' },
        { text: 'LinkedIn', href: 'https://www.linkedin.com/in/carabradley/' },
        { text: 'YouTube', href: 'https://www.youtube.com/@sparkedwithcara' }
    ],
    hero: {
        title: "The world doesn't need more self-help. It needs us awake.",
        text: "",
        actions: []
    },
    postsPerPage: 8,
    projectsPerPage: 8
};

export default siteConfig;