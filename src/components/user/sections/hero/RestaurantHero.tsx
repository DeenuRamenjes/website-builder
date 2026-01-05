"use client";

import React, { useCallback } from "react";
import { useNode, Element } from "@craftjs/core";
import { createUniversalSettings, commonPropMeta, PropMetaMap, PROP_GROUPS } from "../../../editor/settings";
import { useAnimation, UseAnimationProps } from "../../../../hooks/useAnimation";
import { Container } from "../../Container";
import { Heading } from "../../Heading";
import { Text } from "../../Text";
import { Button } from "../../Button";
import { Emoji } from "../../Emoji";

interface RestaurantHeroProps {
    backgroundImage?: string;
    overlayColor?: string;
    accentColor?: string;
}

interface FullRestaurantHeroProps extends RestaurantHeroProps, UseAnimationProps { }

const propMeta: PropMetaMap = {
    backgroundImage: { type: 'image', label: 'Background Image URL', group: PROP_GROUPS.CONTENT },
    overlayColor: { type: 'color', label: 'Overlay Color', group: PROP_GROUPS.COLORS },
    accentColor: { type: 'color', label: 'Accent Color (Gold)', group: PROP_GROUPS.COLORS },
    ...commonPropMeta.animationProps,
};

export const RestaurantHero = ({
    backgroundImage = "",
    overlayColor = "rgba(0,0,0,0.75)",
    accentColor = "#c9a55c",
    ...animationProps
}: FullRestaurantHeroProps) => {
    const { connectors: { connect, drag } } = useNode();
    const { elementRef, animationStyles, animationClassName } = useAnimation(animationProps);

    const nodeRef = useCallback(
        (node: HTMLElement | null) => {
            if (node) connect(drag(node));
        },
        [connect, drag]
    );

    return (
        <section
            ref={(node) => {
                nodeRef(node);
                elementRef.current = node;
            }}
            className={`min-h-screen flex items-center py-20 px-8 relative ${animationClassName}`}
            style={{
                background: backgroundImage
                    ? `linear-gradient(to bottom, ${overlayColor}, ${overlayColor}), url(${backgroundImage})`
                    : "#1a1a1a",
                backgroundSize: "cover",
                backgroundPosition: "center",
                ...animationStyles
            }}
        >
            <div className="max-w-4xl mx-auto text-center">
                <Element
                    is={Container}
                    id="restaurant-hero-content"
                    backgroundColor="transparent"
                    padding={0}
                    flexDirection="column"
                    alignItems="center"
                    gap={24}
                    canvas
                >
                    <Element is={Container} id="restaurant-tagline-row" backgroundColor="transparent" padding={0} flexDirection="row" alignItems="center" gap={16} canvas>
                        <div className="h-px w-12" style={{ backgroundColor: accentColor }} />
                        <Element is={Text} id="restaurant-tagline" text="FINE DINING EXPERIENCE" color={accentColor} fontSize={14} fontWeight="bold" textAlign="center" />
                        <div className="h-px w-12" style={{ backgroundColor: accentColor }} />
                    </Element>
                    <Element is={Heading} id="restaurant-headline" text="Where Every Meal Becomes a Memory" level={1} color="#ffffff" textAlign="center" />
                    <Element is={Text} id="restaurant-description" text="Experience culinary excellence in an atmosphere of warmth and elegance. Fresh ingredients, passionate chefs, unforgettable flavors." color="rgba(255,255,255,0.7)" fontSize={18} textAlign="center" />
                    <Element is={Container} id="restaurant-hero-buttons" backgroundColor="transparent" padding={0} flexDirection="row" gap={16} canvas>
                        <Element is={Button} id="restaurant-btn-reserve" text="Reserve a Table" size="lg" variant="solid" />
                        <Element is={Button} id="restaurant-btn-menu" text="View Menu" size="lg" variant="outline" />
                    </Element>
                    <Element is={Container} id="restaurant-hours" backgroundColor="transparent" padding={0} flexDirection="row" alignItems="center" gap={8} canvas>
                        <Element is={Emoji} id="restaurant-clock" emoji="🕐" size={24} backgroundColor="transparent" />
                        <Element is={Text} id="restaurant-hours-text" text="Open Daily: 5PM - 11PM" color="rgba(255,255,255,0.6)" fontSize={14} />
                    </Element>
                </Element>
            </div>

            {/* Decorative food emojis */}
            <div className="absolute bottom-10 left-10 text-6xl opacity-20">🍷</div>
            <div className="absolute top-20 right-20 text-6xl opacity-20">🍽️</div>
        </section>
    );
};

RestaurantHero.craft = {
    displayName: "Restaurant Hero",
    props: {
        backgroundImage: "",
        overlayColor: "rgba(0,0,0,0.75)",
        accentColor: "#c9a55c",
    },
    related: {
        settings: createUniversalSettings(propMeta),
    },
};
