
import { useEffect, useState, useRef } from 'react';

export interface UseAnimationProps {
    animation?: string;
    animationDuration?: number;
    animationDelay?: number;
    animationIterationCount?: string | number;
    animationTimingFunction?: string;
    animateOnScroll?: boolean;
    scrollThreshold?: number;
    hoverAnimation?: string;
    hoverScale?: number;
}

export const useAnimation = (props: UseAnimationProps) => {
    const {
        animation = 'none',
        animationDuration = 600,
        animationDelay = 0,
        animationIterationCount = '1',
        animationTimingFunction = 'ease',
        animateOnScroll = false,
        scrollThreshold = 0.1,
        hoverAnimation = 'none',
        hoverScale,
    } = props;

    const [isVisible, setIsVisible] = useState(!animateOnScroll);
    const elementRef = useRef<HTMLElement | null>(null);

    useEffect(() => {
        if (!animateOnScroll) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    // Unobserve after animating once if desired, or keep for repeat
                    // observer.unobserve(entry.target);
                }
            },
            { threshold: scrollThreshold }
        );

        if (elementRef.current) {
            observer.observe(elementRef.current);
        }

        return () => observer.disconnect();
    }, [animateOnScroll, scrollThreshold]);

    const getAnimationStyles = (): React.CSSProperties => {
        if (animation === 'none' || !isVisible) return {};

        return {
            animationName: animation,
            animationDuration: `${animationDuration}ms`,
            animationDelay: `${animationDelay}ms`,
            animationIterationCount,
            animationTimingFunction,
            animationFillMode: 'both',
        };
    };

    const getAnimationClassName = () => {
        const classes = [];

        if (animation !== 'none') {
            classes.push(`animate-${animation}`);
        }

        if (animateOnScroll && !isVisible) {
            classes.push('reveal-hidden');
        } else if (animateOnScroll && isVisible) {
            classes.push('reveal-visible');
        }

        if (hoverAnimation !== 'none') {
            classes.push(`hover-${hoverAnimation}`);
        }

        return classes.join(' ');
    };

    const hoverStyles: React.CSSProperties = {};
    if (hoverAnimation === 'grow' && hoverScale) {
        // We'll use CSS variables for custom scales if needed, or just let the class handle it
        // For custom scale, we can inject a CSS variable
    }

    return {
        elementRef,
        animationStyles: getAnimationStyles(),
        animationClassName: getAnimationClassName(),
        isVisible,
    };
};
