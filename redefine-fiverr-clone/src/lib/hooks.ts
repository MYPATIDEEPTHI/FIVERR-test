import { useState, useEffect, useRef } from 'react';

export function useScrollDirection() {
    const [scrollDirection, setScrollDirection] = useState<'up' | 'down' | null>(null);
    const [isAtTop, setIsAtTop] = useState(true);
    const [isScrolled, setIsScrolled] = useState(false);
    const prevOffset = useRef(0);

    useEffect(() => {
        const handleScroll = () => {
            const currentOffset = window.scrollY || document.documentElement.scrollTop;

            setIsAtTop(currentOffset < 20);
            setIsScrolled(currentOffset > 20);

            const threshold = 15;
            const diff = currentOffset - prevOffset.current;

            if (currentOffset <= 20) {
                setScrollDirection(null);
            } else if (Math.abs(diff) > threshold) {
                if (currentOffset > prevOffset.current && currentOffset > 150) {
                    setScrollDirection('down');
                } else if (currentOffset < prevOffset.current) {
                    setScrollDirection('up');
                }
                prevOffset.current = currentOffset;
            }
        };

        handleScroll();

        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return { scrollDirection, isAtTop, isScrolled };
}
