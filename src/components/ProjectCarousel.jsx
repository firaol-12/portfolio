import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';

const AUTOPLAY_MS = 5000;
const EDGE_GAP = 16; // px kept between the outermost poster and the edge, so its rounded corners and shadow show
const SCALE_STEP = 0.18; // each step away from the centre is 18% smaller
// Smooth "ease out" curve used for every slide change.
const EASE = 'cubic-bezier(0.22, 1, 0.36, 1)';

// Cloudinary URLs get resized for a wide slide; local images are used as they are.
const sized = (url) => url.includes('res.cloudinary.com') ? url.replace('/upload/', '/upload/f_auto,q_auto,w_1200,dpr_auto/') : url;

// Distance from the active slide, wrapped so the list loops (e.g. -1 is the slide on the left).
function offsetFrom(index, active, count) {
    let offset = (index - active + count) % count;
    if (offset > count / 2) offset -= count;
    return offset;
}

// Places a slide so the outermost visible ones end just inside the frame instead of being cut off.
// `frame` is the width of the visible area, `slot` the width of the centre slide (both in px).
function slideStyle(offset, frame, slot, phone, animate) {
    const sides = phone ? 1 : 2;
    const distance = Math.abs(offset);
    const hidden = distance > sides;
    const scale = 1 - Math.min(distance, sides + 1) * SCALE_STEP;
    // Free space on each side of the centre slide; the outermost slide's edge stops EDGE_GAP before the frame edge.
    const space = Math.max(0, (frame - slot) / 2 - EDGE_GAP);
    const step = Math.min(distance, sides + 1);
    const edge = slot / 2 + space * (step / sides);
    const shift = distance === 0 ? 0 : Math.sign(offset) * (edge - (scale * slot) / 2);
    return {
        // No 3D tilt on phones: it costs more to draw and made the slide change stutter.
        transform: `translate3d(${shift}px, 0, 0) scale(${scale})${phone ? '' : ` rotateY(${offset * -6}deg)`}`,
        transition: animate ? `transform 600ms ${EASE}, opacity 400ms ${EASE}` : 'none',
        zIndex: 10 - distance,
        opacity: hidden ? 0 : 1,
        pointerEvents: hidden ? 'none' : 'auto',
    };
}

export default function ProjectCarousel({ projects }) {
    const count = projects.length;
    const [active, setActive] = useState(0);
    const [paused, setPaused] = useState(false);
    const touchStartX = useRef(null);
    // Which posters are portrait, so phones can show them whole instead of cropping.
    const [portrait, setPortrait] = useState({});
    // Measured widths of the visible frame and the centre slide, used to place the side slides.
    const frameRef = useRef(null);
    const slotRef = useRef(null);
    const [size, setSize] = useState({ frame: 0, slot: 0 });
    // Measured before the first paint, so slides start in place instead of sliding out from the centre.
    useLayoutEffect(() => {
        const measure = () => setSize({
            frame: frameRef.current?.clientWidth ?? 0,
            slot: slotRef.current?.clientWidth ?? 0,
        });
        measure();
        const observer = new ResizeObserver(measure);
        if (frameRef.current) observer.observe(frameRef.current);
        return () => observer.disconnect();
    }, []);
    const phone = size.frame > 0 && size.frame < 1024;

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
            {/* Bottom padding leaves room for the slide shadow so it isn't cut off. */}
            <div ref={frameRef} className="w-full overflow-hidden pt-6 pb-10 lg:pt-10 lg:pb-14" style={{ perspective: '1600px' }}>
                {/* The centre slot sets the size; side slides are moved out of it with transforms.
                    Phones: all slides share one grid cell, so the slot is as tall as the tallest card (portrait).
                    Laptop and desktop (1024px and up): a fixed 16:9 slot (landscape). */}
                <div
                    ref={slotRef}
                    className="relative mx-auto grid w-[84%] max-w-[440px] lg:max-w-none lg:block lg:w-[min(900px,72%)] lg:aspect-video"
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
                                style={slideStyle(offset, size.frame, size.slot, phone, size.frame > 0)}
                                className={`[grid-area:1/1] flex flex-col overflow-hidden rounded-2xl bg-white shadow-xl shadow-black/25
                                    lg:absolute lg:inset-0 lg:block lg:bg-gray-900
                                    will-change-transform [backface-visibility:hidden] motion-reduce:!transition-none
                                    ${isActive ? '' : 'cursor-pointer'}`}
                            >
                                {/* Poster. Phones: a 4:3 box on top of the card. Desktop: fills the slide. */}
                                <div className="relative aspect-[4/3] w-full shrink-0 overflow-hidden lg:absolute lg:inset-0 lg:aspect-auto">
                                    {/* Portrait posters only: a blurred copy fills the frame so they don't leave empty bars. */}
                                    {portrait[project.title] && (
                                        <img src={sized(project.image)} alt="" aria-hidden="true"
                                            className="absolute inset-0 h-full w-full object-cover scale-110 blur-2xl brightness-90" />
                                    )}
                                    <img src={sized(project.image)} alt={project.alt}
                                        onLoad={(e) => {
                                            const isPortrait = e.currentTarget.naturalHeight > e.currentTarget.naturalWidth;
                                            setPortrait((p) => (p[project.title] === isPortrait ? p : { ...p, [project.title]: isPortrait }));
                                        }}
                                        className={`absolute inset-0 h-full w-full lg:object-contain lg:object-right
                                            ${portrait[project.title] ? 'object-contain' : 'object-cover object-right'}`} />
                                </div>

                                {/* Description. Phones: under the poster, dark text on white.
                                    Desktop: on the left of the poster with only a faint text shadow.
                                    Set `textTone: 'dark'` on a project whose poster is light on the left. */}
                                <div className={`flex flex-col gap-2 px-5 pt-4 pb-3 text-center text-gray-900
                                    lg:absolute lg:inset-y-0 lg:left-0 lg:w-[46%] lg:justify-center lg:gap-3 lg:pl-8 lg:pr-4 lg:pb-16 lg:pt-8 lg:text-left
                                    ${project.textTone === 'dark'
                                        ? 'lg:[text-shadow:0_1px_2px_rgb(255_255_255/0.3)]'
                                        : 'lg:text-white lg:[text-shadow:0_1px_2px_rgb(0_0_0/0.3)]'}
                                    ${isActive ? '' : 'lg:invisible'}`}>
                                    <h3 className={`text-lg lg:text-xl xl:text-2xl font-bold ${project.textTone === 'dark' ? '' : 'lg:text-amber-300'}`}>{project.title}</h3>
                                    <p className="text-sm lg:text-xs xl:text-sm leading-relaxed text-gray-600 lg:text-inherit lg:overflow-y-auto lg:pr-2">
                                        {project.description}
                                    </p>
                                </div>

                                <a
                                    href={project.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className={`mx-auto mt-auto mb-5 lg:m-0 lg:absolute lg:bottom-4 lg:left-1/2 lg:-translate-x-1/2 z-10 rounded-4xl bg-amber-300 px-8 py-2 text-white shadow-lg hover:bg-amber-400 transition-colors ${isActive ? '' : 'lg:invisible'}`}
                                >
                                    View more
                                </a>
                            </article>
                        );
                    })}
                </div>
            </div>

            {/* Arrows and dots */}
            <div className="relative z-20 flex items-center gap-4">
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

        </section>
    );
}
