import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import ProjectCarousel from './ProjectCarousel';
gsap.registerPlugin(ScrollTrigger);

const projects = [
    {
        title: "Maya: AR Virtual Try-On",
        description: "AI-powered tracking (Google MediaPipe) detects the face and body in real time, so shoppers can try products on live through their camera. 3D models are anchored to the eyes, neck, ears, and head for glasses, necklaces, earrings, and hats. This e-commerce PWA also gives sellers a dashboard with product insights where they can upload photos and 3D models. Uses Prisma ORM for the database, Better Auth for Google and GitHub sign-in, and Stripe for payments.",
        image: "https://res.cloudinary.com/djw0srhou/image/upload/v1796717102/Untitled_Design_3_xmacpf.png",
        alt: "Maya e-commerce with virtual try-on",
        link: "https://maya-three-mu.vercel.app/",
    },
    {
        title: "Yayo E-commerce",
        description: "An installable e-commerce PWA with product listings, a shopping cart and checkout. Payments run through the Chapa payment API, and users sign in with Google.",
        image: "https://res.cloudinary.com/djw0srhou/image/upload/v1791556286/Dark_Blue_and_White_Futuristic_Geometric_Modern_Technology_Flyer_2_vxmipp.png",
        alt: "Yayo E-commerce",
        link: "https://frontend-ecommerce-gy35.vercel.app/",
    },
    {
        title: "Kuku: RAG Document Chatbot",
        description: "A multilingual AI chatbot built with retrieval-augmented generation (RAG). Upload a PDF, Word or text file and ask questions in Afaan Oromoo, Amharic, Tigrinya or English, even about a document written in another language. Kuku splits each file into chunks, turns them into vectors with the bge-m3 embedding model and stores them in PostgreSQL with pgvector. For each question it finds the 5 closest chunks, and Gemini streams back an answer that uses only those passages, with numbered citations you can open and check. The chunker also splits on Ethiopic punctuation, so Amharic and Tigrinya chunks end at real sentences. Built with Next.js, React, TypeScript, Tailwind CSS and OpenRouter, and installable as a PWA.",
        image: "https://res.cloudinary.com/djw0srhou/image/upload/v1798272898/Untitled_Design_8_bvi9lr.png",
        alt: "Kuku RAG document chatbot",
        link: "https://kuku-rag.vercel.app/",
    },
    {
        title: "Hotel Booking Website",
        description: "A hotel website where users can browse rooms, check availability and make bookings.",
        image: "https://res.cloudinary.com/djw0srhou/image/upload/v1782811006/img2_dhke9m.png",
        alt: "Hotel Booking Website",
        link: "https://effulgent-semolina-13e511.netlify.app/",
    },
    {
        title: "Photography Website",
        description: "A portfolio website for a photography studio that showcases galleries and services.",
        image: "https://res.cloudinary.com/djw0srhou/image/upload/v1782811001/img1_arjrz9.png",
        alt: "Photography Website",
        link: "https://bashaashaastudio.netlify.app/",
    },
    {
        title: "Blog Platform",
        description: "A blog platform for writing, publishing and reading articles.",
        image: "https://res.cloudinary.com/djw0srhou/image/upload/v1782810990/Home_3_bvvfbr.png",
        alt: "Blog Platform",
        link: "https://youtu.be/I9LpE_u1l2Y",
    },
    {
        title: "To-Do App",
        description: "A task manager for adding, completing and organizing daily to-dos. It is a PWA, so users can install it and use it like a normal app.",
        image: "https://res.cloudinary.com/djw0srhou/image/upload/v1791556281/AR_Floating_Elements_Flyer_b658oh.png",
        alt: "To-Do App",
        link: "https://yaayoo.vercel.app/",
    },
];

export default function Website() {
    const container = useRef(null);
    useGSAP(() => {
        gsap.from(container.current, {
            opacity: 0,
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
