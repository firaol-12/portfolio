import { useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);
import img1 from "../assets/pro1.png"
import img2 from "../assets/pro2.png"
import mayaImg from "../assets/project/maya.webp"
// import img3 from "../assets/project/img1.png"

export default function Website (){
    const container = useRef(null);
    const box1 = useRef(null);
    const box2 = useRef(null);
    const box3 = useRef(null);

  useGSAP(() => {
    const tl = gsap.timeline({
      defaults: { ease: 'power2.out' },
      scrollTrigger: {
        trigger: container.current, // watch this element
        start: 'top 80%',           // when top of container hits 80% down the viewport
        // markers: true,           // 👈 uncomment while testing, shows debug lines
      },
    });

      tl.from(box1.current, {
          opacity: 0,
          scale: 0.8,
          duration: 0.8,
        })
       .from(box2.current, {
          opacity: 0,
          scale: 0.8,
          duration: 0.8,
        },)
        .from(box3.current, {
          opacity: 0,
          scale: 0.8,
          duration: 0.6,
        },) // starts 0.4s before the previous one ends
    }, { scope: container });
    return(
        <div ref={container} className="md:w-5/6 flex-wrap flex flex-col md:flex-row justify-center gap-12 md:gap-30 md:justify-center items-center ">
            <div className="w-70 my-3 min-h-95 pb-4 flex justify-between items-center flex-col rounded-2xl  shadow-2xl shadow-black/40 ">
                <img src={mayaImg} alt="Maya e-commerce with virtual try-on" className="object-cover object-top w-70 h-75 overflow-hidden rounded-t-2xl rounded-b-3xl" />
                <div className="flex w-full pt-4 flex-col gap-2 justify-center items-center">
                    <h3>Maya: E-commerce with Virtual Try-On</h3>
                    <p className="text-sm text-gray-600 text-center px-4">An e-commerce PWA with virtual try-on built on Google MediaPipe, which tracks the eyes for glasses, neck for necklaces, ears for earrings and head for hats and caps. Sellers get a dashboard with product insights and can upload photos and 3D models. Includes Stripe payments and Google and GitHub sign-in.</p>
                    <button className="rounded-4xl text-white bg-amber-300 pt-2 pb-2 pl-8 pr-8 w-40 "><a href="https://maya-three-mu.vercel.app/" target="_blank" rel="noopener noreferrer">View more</a></button>
                </div>
            </div>
            <div ref={box3} className="w-70 my-3 min-h-95 pb-4 flex justify-between items-center flex-col rounded-2xl  shadow-2xl shadow-black/40 ">
                <img src="https://res.cloudinary.com/djw0srhou/image/upload/f_auto,q_auto,w_400,dpr_auto/v1791556286/Dark_Blue_and_White_Futuristic_Geometric_Modern_Technology_Flyer_2_vxmipp.png" alt="Project 3" className="bject-cover w-70 h-75 overflow-hidden rounded-t-2xl rounded-b-3xl" />
                <div className="flex w-full pt-4 justify-center items-center flex-col gap-2">
                    <h3>E-commerce Platform</h3>
                    <p className="text-sm text-gray-600 text-center px-4">An online store with product listings, a shopping cart and a smooth checkout flow.</p>
                    <button className="rounded-4xl text-white bg-amber-300 pt-2 pb-2 pl-8 pr-8 w-40 "><a href="https://frontend-ecommerce-gy35.vercel.app/" target="_blank" rel="noopener noreferrer">View more</a></button>
                </div>
            </div>
            <div ref={box1} className="w-70  my-3 min-h-95 pb-4 flex justify-between items-center flex-col rounded-2xl  shadow-2xl shadow-black/40 ">
                <img src="https://res.cloudinary.com/djw0srhou/image/upload/f_auto,q_auto,w_400,dpr_auto/v1782811006/img2_dhke9m.png" alt="Project 1" className="object-cover w-70 h-75 overflow-hidden rounded-t-2xl rounded-b-3xl" />
                <div className="flex w-full pt-4 flex-col gap-2 justify-center items-center">
                    <h3>Hotel Booking Website</h3>
                    <p className="text-sm text-gray-600 text-center px-4">A hotel website where users can browse rooms, check availability and make bookings.</p>
                    <button className="rounded-4xl text-white bg-amber-300 pt-2 pb-2 pl-8 pr-8 w-40View more"><a href="https://effulgent-semolina-13e511.netlify.app/" target="_blank" rel="noopener noreferrer">View more</a></button>
                </div>
            </div>
            <div ref={box2} className="w-70  my-3 min-h-95 pb-4 flex justify-between items-center flex-col rounded-2xl  shadow-2xl shadow-black/40 ">
                <img src="https://res.cloudinary.com/djw0srhou/image/upload/f_auto,q_auto,w_400,dpr_auto/v1782811001/img1_arjrz9.png" alt="Project 2" className="bject-cover w-70 h-75 overflow-hidden rounded-t-2xl rounded-b-3xl" />
                <div className="flex w-full pt-4 flex-col gap-2 justify-center items-center">
                    <h3>Photography  Website </h3>
                    <p className="text-sm text-gray-600 text-center px-4">A portfolio website for a photography studio that showcases galleries and services.</p>
                    <button className="rounded-4xl text-white bg-amber-300 pt-2 pb-2 pl-8 pr-8 w-40 "><a href="https://bashaashaastudio.netlify.app/" target="_blank" rel="noopener noreferrer">View more</a></button>
                </div>
            </div>
            <div ref={box3} className="w-70  my-3 min-h-95 pb-4 flex justify-between items-center flex-col rounded-2xl  shadow-2xl shadow-black/40 ">
                <img src="https://res.cloudinary.com/djw0srhou/image/upload/f_auto,q_auto,w_400,dpr_auto/v1782810990/Home_3_bvvfbr.png" alt="Project 3" className="bject-cover w-70 h-75 overflow-hidden rounded-t-2xl rounded-b-3xl" />
                <div className="flex w-full pt-4 flex-col gap-2 justify-center items-center">
                    <h3>Blog Platform</h3>
                    <p className="text-sm text-gray-600 text-center px-4">A blog platform for writing, publishing and reading articles.</p>
                    <button className="rounded-4xl text-white bg-amber-300 pt-2 pb-2 pl-8 pr-8 w-40 "><a href="https://youtu.be/I9LpE_u1l2Y">View more</a></button>
                </div>
            </div>

            <div ref={box3} className="w-70   min-h-95 pb-4 flex justify-between items-center flex-col rounded-2xl  shadow-2xl shadow-black/40 ">
                <img src="https://res.cloudinary.com/djw0srhou/image/upload/f_auto,q_auto,w_400,dpr_auto/v1791556281/AR_Floating_Elements_Flyer_b658oh.png" alt="Project 3" className="bject-cover w-70 h-75 overflow-hidden rounded-t-2xl rounded-b-3xl" />
                <div className="flex w-full pt-4 flex-col gap-2 justify-center items-center">
                    <h3>To-Do App</h3>
                    <p className="text-sm text-gray-600 text-center px-4">A simple task manager for adding, completing and organizing daily to-dos.</p>
                    <button className="rounded-4xl text-white bg-amber-300 pt-2 pb-2 pl-8 pr-8 w-40 "><a href="https://yaayoo.vercel.app/" target="_blank" rel="noopener noreferrer"g>View more</a></button>
                </div>
            </div>
        </div>
    )
}