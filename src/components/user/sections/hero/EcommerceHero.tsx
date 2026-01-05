"use client";

import React, { useCallback } from "react";
import { useNode, Element } from "@craftjs/core";
import { Container } from "../../Container";
import { Heading } from "../../Heading";
import { Text } from "../../Text";
import { Button } from "../../Button";
import { Badge } from "../../Badge";
import { Emoji } from "../../Emoji";
import { createUniversalSettings, commonPropMeta, PropMetaMap, PROP_GROUPS } from "../../../editor/settings";
import { useAnimation, UseAnimationProps } from "../../../../hooks/useAnimation";

interface EcommerceHeroProps {
    gradientFrom?: string;
    gradientTo?: string;
    productGradientFrom?: string;
    productGradientTo?: string;
}

interface FullEcommerceHeroProps extends EcommerceHeroProps, UseAnimationProps { }

const propMeta: PropMetaMap = {
    gradientFrom: { type: 'color', label: 'Background Gradient From', group: PROP_GROUPS.COLORS },
    gradientTo: { type: 'color', label: 'Background Gradient To', group: PROP_GROUPS.COLORS },
    productGradientFrom: { type: 'color', label: 'Product Card Gradient From', group: PROP_GROUPS.COLORS },
    productGradientTo: { type: 'color', label: 'Product Card Gradient To', group: PROP_GROUPS.COLORS },
    ...commonPropMeta.animationProps,
};

export const EcommerceHero = ({
    gradientFrom = "#1a1a2e",
    gradientTo = "#16213e",
    productGradientFrom = "#8b5cf6",
    productGradientTo = "#ec4899",
    ...animationProps
}: FullEcommerceHeroProps) => {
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
            className={`min-h-[85vh] flex items-center py-20 px-8 ${animationClassName}`}
            style={{ background: `linear-gradient(135deg, ${gradientFrom} 0%, ${gradientTo} 100%)`, ...animationStyles }}
        >
            <div className="max-w-6xl mx-auto w-full">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    <Element
                        is={Container}
                        id="ecommerce-hero-content"
                        backgroundColor="transparent"
                        padding={0}
                        flexDirection="column"
                        gap={24}
                        canvas
                    >
                        <Element is={Badge} id="ecommerce-badge" text="✨ NEW COLLECTION" backgroundColor="rgba(139, 92, 246, 0.2)" textColor="#a78bfa" />
                        <Element is={Heading} id="ecommerce-headline" text="Discover Premium Products" level={1} color="#ffffff" />
                        <Element is={Text} id="ecommerce-description" text="Explore our curated collection of premium products designed for modern life. Quality meets style in every piece." color="rgba(255,255,255,0.7)" fontSize={18} />
                        <Element is={Container} id="ecommerce-hero-buttons" backgroundColor="transparent" padding={0} flexDirection="row" gap={16} canvas>
                            <Element is={Button} id="ecommerce-btn-shop" text="Shop Now" size="lg" variant="solid" />
                            <Element is={Button} id="ecommerce-btn-catalog" text="View Catalog" size="lg" variant="outline" />
                        </Element>
                        <Element is={Container} id="ecommerce-rating" backgroundColor="transparent" padding={0} flexDirection="row" alignItems="center" gap={8} canvas>
                            <Element is={Text} id="ecommerce-stars" text="⭐⭐⭐⭐⭐" fontSize={16} />
                            <Element is={Text} id="ecommerce-reviews" text="Rated 4.9/5 from 2,000+ reviews" color="rgba(255,255,255,0.6)" fontSize={14} />
                        </Element>
                    </Element>
                    <div className="flex justify-center">
                        <div className="relative">
                            <div
                                className="w-72 h-72 rounded-3xl flex items-center justify-center text-8xl transform rotate-6 shadow-2xl"
                                style={{ background: `linear-gradient(to bottom right, ${productGradientFrom}, ${productGradientTo})` }}
                            >
                                <Element is={Emoji} id="ecommerce-product" emoji="🎧" size={96} backgroundColor="transparent" />
                            </div>
                            <div className="absolute -bottom-4 -left-4 px-4 py-2 bg-white rounded-xl shadow-lg">
                                <Element is={Text} id="ecommerce-price-label" text="Starting from" color="#71717a" fontSize={12} />
                                <Element is={Text} id="ecommerce-price" text="$199" color="#18181b" fontSize={20} fontWeight="bold" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

EcommerceHero.craft = {
    displayName: "E-commerce Hero",
    props: {
        gradientFrom: "#1a1a2e",
        gradientTo: "#16213e",
        productGradientFrom: "#8b5cf6",
        productGradientTo: "#ec4899",
    },
    related: {
        settings: createUniversalSettings(propMeta),
    },
};
