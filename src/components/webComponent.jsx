import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import ProjectCarousel from './ProjectCarousel';
import mayaPoster from '../assets/project/maya-poster.png';
import yayoPoster from '../assets/project/yayo.webp';
import kukuPoster from '../assets/project/kuku.webp';
import jimmaPoster from '../assets/project/jimma.webp';
import bashaashaaPoster from '../assets/project/bashaashaa.webp';
import logloopPoster from '../assets/project/logloop.webp';
import todoPoster from '../assets/project/todo.webp';
gsap.registerPlugin(ScrollTrigger);

const projects = [
    {
        title: "Maya: AR Virtual Try-On",
        description: "AI-powered tracking (Google MediaPipe) detects the face and body in real time, so shoppers can try on glasses, necklaces, earrings and hats live through their camera. Sellers get a dashboard with product insights and can upload photos and 3D models. Built with Prisma ORM, Better Auth for Google and GitHub sign-in, and Stripe payments.",
        image: mayaPoster,
        textTone: "dark",
        alt: "Maya e-commerce with virtual try-on",
        link: "https://maya-three-mu.vercel.app/",
    },
    {
        title: "Yayo E-commerce",
        description: "An installable e-commerce PWA where shoppers browse products by category, save favorites, add items to the cart and check out. Payments run through the Chapa payment API, and users sign in with Google. An admin dashboard lets the store owner track orders, products and revenue.",
        image: yayoPoster,
        alt: "Yayo E-commerce",
        link: "https://frontend-ecommerce-gy35.vercel.app/",
    },
    {
        title: "Kuku: RAG Document Chatbot",
        description: "A multilingual AI chatbot built with retrieval-augmented generation (RAG). Upload a PDF, Word or text file and ask questions in Afaan Oromoo, Amharic, Tigrinya or English. Kuku finds the most relevant passages with pgvector search and answers only from them, with numbered citations. Built with Next.js, PostgreSQL and OpenRouter, and installable as a PWA.",
        image: kukuPoster,
        alt: "Kuku RAG document chatbot",
        link: "https://kuku-rag.vercel.app/",
    },
    {
        title: "Hotel Booking Website",
        description: "A website for Jimma Hotel where guests can explore rooms like the Standard Twin Room, see how many guests each room fits and its price per night, and contact the hotel to book. It also presents the hotel's services, such as the pool, kids park, event hall, parking and gym, plus a photo gallery.",
        image: jimmaPoster,
        alt: "Hotel Booking Website",
        link: "https://effulgent-semolina-13e511.netlify.app/",
    },
    {
        title: "Photography Website",
        description: "A website for Bashaashaa, a photography and videography company. Visitors can browse the studio's work by category, including weddings, graduations, family, kids, events, models, travel and landscape, and open each gallery. It also highlights the studio's services, experience and contact details.",
        image: bashaashaaPoster,
        alt: "Photography Website",
        link: "https://bashaashaastudio.netlify.app/",
    },
    {
        title: "Blog Platform",
        description: "Logloop is a blog platform where users sign in, write posts with an image and publish them for others to read. Readers can search for articles, browse posts by category and see the most popular posts on the home page, all in a bright and friendly design.",
        image: logloopPoster,
        textTone: "dark",
        alt: "Blog Platform",
        link: "https://youtu.be/I9LpE_u1l2Y",
    },
    {
        title: "To-Do App",
        description: "Yaayoo is a to-do app for adding, editing, deleting and organizing daily tasks in a clean and simple interface. It is a PWA, so users can install it on a phone or computer and open it from the home screen like a normal app, without the browser bar.",
        image: todoPoster,
        alt: "To-Do App",
        link: "https://yaayoo.vercel.app/",
    },
];

export default function Website() {
    const container = useRef(null);
    useGSAP(() => {
        gsap.from(container.current, {
            scale: 0.9,
            duration: 0.8,
            ease: 'power2.out',
            scrollTrigger: { trigger: container.current, start: 'top 80%' },
        });
    }, { scope: container });

    return (
        <div ref={container} className="w-full">
            <ProjectCarousel projects={projects} />
        </div>
    );
}
