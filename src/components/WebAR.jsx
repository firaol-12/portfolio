import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import ProjectCarousel from './ProjectCarousel';
gsap.registerPlugin(ScrollTrigger);

const projects = [
    {
        title: "AR Business Card",
        description: "A business card that comes to life with AR, showing contact details, links and 3D content when scanned.",
        image: "https://res.cloudinary.com/djw0srhou/image/upload/v1782810991/Augmented_Reality_Business_Card_Poster_g3qsfg.png",
        alt: "AR Business Card",
        link: "https://youtu.be/luoY-jTQ7vk",
    },
    {
        title: "AR Food Menu",
        description: "An interactive AR menu that lets customers preview dishes in 3D before ordering.",
        image: "https://res.cloudinary.com/djw0srhou/image/upload/v1782810999/Minimal_AR_Food_Circle_Poster_2_lqd3by.png",
        alt: "AR Food Menu",
        link: "https://youtube.com/shorts/EB319IGgqi4?feature=share",
    },
    {
        title: "AR Technology Flyer",
        description: "A printed flyer that turns into an animated AR experience when viewed through a phone.",
        image: "https://res.cloudinary.com/djw0srhou/image/upload/v1782810988/Dark_Blue_and_White_Futuristic_Geometric_Modern_Technology_Flyer_p8p8ci.png",
        alt: "AR Technology Flyer",
        link: "https://youtu.be/hF3fS9LHzeY",
    },
];

export default function WebAR() {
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
