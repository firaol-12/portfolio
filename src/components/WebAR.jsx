import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import ProjectCarousel from './ProjectCarousel';
gsap.registerPlugin(ScrollTrigger);

const projects = [
    {
        title: "AR Business Card",
        description: "A printed business card that comes to life with augmented reality. When someone scans it with a phone, contact details, social links and 3D content appear above the card, turning a simple card into an interactive introduction that people remember.",
        image: "https://res.cloudinary.com/djw0srhou/image/upload/v1782810991/Augmented_Reality_Business_Card_Poster_g3qsfg.png",
        alt: "AR Business Card",
        link: "https://youtu.be/luoY-jTQ7vk",
    },
    {
        title: "AR Food Menu",
        description: "An interactive augmented reality menu for restaurants. Customers scan the menu with their phone and see each dish as a 3D model on the table before they order. It helps them choose with confidence and makes the menu more fun to explore.",
        image: "https://res.cloudinary.com/djw0srhou/image/upload/v1782810999/Minimal_AR_Food_Circle_Poster_2_lqd3by.png",
        alt: "AR Food Menu",
        link: "https://youtube.com/shorts/EB319IGgqi4?feature=share",
    },
    {
        title: "AR Technology Flyer",
        textTone: "dark",
        description: "A printed flyer that turns into an animated augmented reality experience when viewed through a phone camera. Icons, images and video float above the page, turning a static flyer into interactive content that grabs attention and shares more than print alone.",
        image: "https://res.cloudinary.com/djw0srhou/image/upload/v1782810988/Dark_Blue_and_White_Futuristic_Geometric_Modern_Technology_Flyer_p8p8ci.png",
        alt: "AR Technology Flyer",
        link: "https://youtu.be/hF3fS9LHzeY",
    },
];

export default function WebAR() {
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
