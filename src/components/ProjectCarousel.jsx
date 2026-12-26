import { useCallback, useEffect, useRef, useState } from 'react';
import ReadMore from './ReadMore';

const AUTOPLAY_MS = 5000;
const VISIBLE_SIDES = 2; // how many posters show on each side of the active one

// Cloudinary URL resized for a wide slide.
const sized = (url) => url.replace('/upload/', '/upload/f_auto,q_auto,w_1200,dpr_auto/');

// Distance from the active slide, wrapped so the list loops (e.g. -1 is the slide on the left).
function offsetFrom(index, active, count) {
    let offset = (index - active + count) % count;
    if (offset > count / 2) offset -= count;
    return offset;
}

function slideStyle(offset) {
    const distance = Math.abs(offset);
    const hidden = distance > VISIBLE_SIDES;
    return {
        transform: `translateX(${offset * 30}%) scale(${1 - distance * 0.18}) rotateY(${offset * -8}deg)`,
        zIndex: 10 - distance,
        opacity: hidden ? 0 : 1,
        filter: distance ? `brightness(${1 - distance * 0.3})` : 'none',
        pointerEvents: hidden ? 'none' : 'auto',
    };
}

export default function ProjectCarousel({ projects }) {
    const count = projects.length;
    const [active, setActive] = useState(0);
    const [paused, setPaused] = useState(false);
    const touchStartX = useRef(null);

    const go = useCallback((index) => setActive((index + count) % count), [count]);
    const next = useCallback(() => go(active + 1), [go, active]);
    const prev = useCallback(() => go(active - 1), [go, active]);

    // Auto-advance. Restarts after every change, so a click gives the user a full interval.
    useEffect(() => {
        const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (paused || reduceMotion || count < 2) return;
        const id = setTimeout(next, AUTOPLAY_MS);
        return () => clearTimeout(id);
    }, [active, paused, next, count]);

    const onKeyDown = (e) => {
        if (e.key === 'ArrowRight') next();
        if (e.key === 'ArrowLeft') prev();
    };
    const onTouchStart = (e) => { touchStartX.current = e.touches[0].clientX; };
    const onTouchEnd = (e) => {
        if (touchStartX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchStartX.current;
        if (Math.abs(dx) > 40) (dx < 0 ? next : prev)();
        touchStartX.current = null;
    };

    const current = projects[active];

    return (
        <section
            aria-roledescription="carousel"
            aria-label="Projects"
            className="w-full flex flex-col items-center"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocus={() => setPaused(true)}
            onBlur={() => setPaused(false)}
            onKeyDown={onKeyDown}
        >
            <div className="w-full overflow-hidden py-6 md:py-10" style={{ perspective: '1600px' }}>
                {/* The centre slot sets the size; side slides are moved out of it with transforms. */}
                <div
                    className="relative mx-auto w-[82vw] md:w-[min(900px,70vw)] aspect-[4/3] md:aspect-video"
                    onTouchStart={onTouchStart}
                    onTouchEnd={onTouchEnd}
                >
                    {projects.map((project, i) => {
                        const offset = offsetFrom(i, active, count);
                        const isActive = offset === 0;
                        return (
                            <article
                                key={project.title}
                                aria-roledescription="slide"
                                aria-label={`${i + 1} of ${count}: ${project.title}`}
                                aria-hidden={!isActive}
                                inert={!isActive}
                                onClick={isActive ? undefined : () => go(i)}
                                style={slideStyle(offset)}
                                className={`absolute inset-0 overflow-hidden rounded-2xl bg-gray-900 shadow-2xl shadow-black/50
                                    transition-all duration-700 ease-out motion-reduce:transition-none
                                    ${isActive ? '' : 'cursor-pointer'}`}
                            >
                                {/* Blurred copy fills the frame so portrait posters don't leave empty bars. */}
                                <img src={sized(project.image)} alt="" aria-hidden="true"
                                    className="absolute inset-0 h-full w-full object-cover scale-110 blur-2xl brightness-50" />
                                <img src={sized(project.image)} alt={project.alt} loading="lazy"
                                    className="absolute inset-0 h-full w-full object-contain md:object-right" />

                                {/* Description on the left (tablet and desktop). */}
                                <div className={`hidden md:flex absolute inset-y-0 left-0 w-[55%] flex-col justify-center gap-3 pl-8 pr-10 pb-16 pt-8
                                    bg-gradient-to-r from-black/90 via-black/70 to-transparent text-white
                                    transition-opacity duration-500 ${isActive ? 'opacity-100' : 'opacity-0'}`}>
                                    <h3 className="text-2xl lg:text-3xl font-bold text-amber-300">{project.title}</h3>
                                    <p className="text-xs lg:text-sm leading-relaxed text-gray-100 overflow-y-auto pr-2">
                                        {project.description}
                                    </p>
                                </div>

                                <a
                                    href={project.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className={`absolute bottom-4 left-1/2 -translate-x-1/2 z-10 rounded-4xl bg-amber-300 px-8 py-2 text-white shadow-lg hover:bg-amber-400 transition-opacity ${isActive ? 'opacity-100' : 'opacity-0'}`}
                                >
                                    View more
                                </a>
                            </article>
                        );
                    })}
                </div>
            </div>

            {/* Arrows and dots */}
            <div className="flex items-center gap-4">
                <button type="button" onClick={prev} aria-label="Previous project"
                    className="h-10 w-10 rounded-full bg-amber-300 text-white text-xl shadow hover:bg-amber-400 cursor-pointer">
                    ‹
                </button>
                <div className="flex gap-2">
                    {projects.map((project, i) => (
                        <button
                            key={project.title}
                            type="button"
                            onClick={() => go(i)}
                            aria-label={`Show ${project.title}`}
                            aria-current={i === active}
                            className={`h-2.5 rounded-full transition-all cursor-pointer ${i === active ? 'w-8 bg-amber-300' : 'w-2.5 bg-gray-300'}`}
                        />
                    ))}
                </div>
                <button type="button" onClick={next} aria-label="Next project"
                    className="h-10 w-10 rounded-full bg-amber-300 text-white text-xl shadow hover:bg-amber-400 cursor-pointer">
                    ›
                </button>
            </div>

            {/* Description under the poster on phones, where the poster is too small for text. */}
            <div className="md:hidden mt-6 w-[82vw] flex flex-col items-center gap-2 text-center" aria-live="polite">
                <h3 className="text-xl font-bold">{current.title}</h3>
                <ReadMore key={current.title}>{current.description}</ReadMore>
            </div>
        </section>
    );
}
