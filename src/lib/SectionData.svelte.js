import About from "./project pages/About.svelte";
import Serendipity from "./project pages/Serendipity.svelte";
import Creative from "./project pages/Creative.svelte";
import Generative from "./project pages/Generative.svelte";
import Greenhouse from "./project pages/Greenhouse.svelte";
import Contact from "./project pages/Contant.svelte";
import Embodiment from "./project pages/Embodiment.svelte";
import Portfolio from "./project pages/Portfolio.svelte";

export const selectedSection = $state({
    section: null,
});

export const sections = [
    {
        id: 'about',
        title: 'About',
        content: "I build tools, systems, and artworks that spark exploration. My work lives at the intersection of technology, learning, and creativity — from playful engines for discovery to platforms that help people imagine new ways of thinking and making.",
        tag: 'Curiosity as a compass',
        image: './about.png',
        component: About
    },{
        id: 'creative',
        title: 'Creative Coding Platform',
        content: 'An interactive playground where code comes alive. Visitors can tinker with algorithms, tweak parameters, study the source, and see how small changes ripple into big effects. The platform includes tutorials and experiments meant to spark curiosity and make creative coding accessible. I once tried to build it as a business — but now it’s free for anyone to explore.',
        tag: 'DISCOVER, PLAY, STUDY, and EXPLORE',
        image: './creative.png',
        component: Creative
    },{
        id: 'generative',
        title: 'Generative Art',
        content: 'I create artworks that emerge from algorithms, randomness, and rules — a balance between control and chaos. Each piece is a system that produces infinite variations, a reminder that code can be alive and surprising.',
        tag: 'and NFTs !',
        image: './art.webp',
        component: Generative 
    },{
        id: 'serendipity',
        title: 'Serendipity Engine',
        content: 'A collection of small, experimental apps designed to nudge people into unexpected ideas. The engine takes your inputs — feelings, topics, vibes — and turns them into playful pathways, surprising connections, and sparks for self-directed learning.',
        tag: 'Educational AI stuff',
        image: './serendipity.png',
        component: Serendipity
    },{
        id: 'embodiment',
        title: 'The Embodiment Conference Portal',
        content: 'For this massive online conference, I developed an interactive portal that helped thousands of people navigate talks, workshops, and connections. It was part festival map, part knowledge garden, part community heartbeat.',
        tag: 'A global gathering, made tangible.',
        image: './embodiment.webp',
        component: Embodiment
    },{
        id: 'greenhouse',
        title: 'Greenhouse App',
        content: 'Built for a high school where students design their own paths, this app helps track projects, research, and schedules. It’s both a practical tool and a reflection of a bigger question: how can technology support independent learners?',
        tag: 'A handbook for self-organized learning.',
        image: './greenhouse.webp',
        component: Greenhouse
    },{ 
        id: 'portfolio',
        title: 'My Portfolio',
        content: 'I designed this site the way I design projects: with experimentation at the core. It draws from brutalist web aesthetics, bold typography, and playful motion. Under the hood, it’s hand-built with modern web tools — both a showcase of my work and a reflection of how I like to build: simple, expressive, and alive.',
        tag: 'The medium is part of the message.',
        image: './portfolio.webp',
        component: Portfolio
    },{ 
        id: 'contact',
        title: 'Contact', 
        content: 'I’d love to hear from you — whether it’s about collaboration, commissions, or just trading strange ideas.', 
        tag: 'Let’s make something unexpected.', 
        component: Contact, 
        image: './art.webp' 
    }
];