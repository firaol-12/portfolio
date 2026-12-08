import { useEffect, useRef, useState } from 'react';

// Shows text clamped to 3 lines, with a toggle when the text is longer than that.
export default function ReadMore({ children }) {
    const textRef = useRef(null);
    const [expanded, setExpanded] = useState(false);
    const [overflows, setOverflows] = useState(false);

    useEffect(() => {
        const el = textRef.current;
        if (!el) return;
        const check = () => {
            if (!expanded) setOverflows(el.scrollHeight > el.clientHeight + 1);
        };
        check();
        window.addEventListener('resize', check);
        return () => window.removeEventListener('resize', check);
    }, [expanded]);

    return (
        <div className="px-4 text-center">
            <p ref={textRef} className={`text-sm text-gray-600 min-h-15 ${expanded ? '' : 'line-clamp-3'}`}>
                {children}
            </p>
            {/* Always rendered so every card keeps the same height; hidden when not needed. */}
            <button
                type="button"
                onClick={() => setExpanded(!expanded)}
                className={`text-xs font-semibold text-amber-500 hover:underline ${overflows || expanded ? '' : 'invisible'}`}
                tabIndex={overflows || expanded ? 0 : -1}
            >
                {expanded ? 'Read less' : 'Read more'}
            </button>
        </div>
    );
}
