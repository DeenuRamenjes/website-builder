"use client";

import React, { useCallback } from "react";
import { useNode, Element } from "@craftjs/core";
import { Container } from "../../Container";
import { Heading } from "../../Heading";
import { Text } from "../../Text";
import { Badge } from "../../Badge";
import { Image } from "../../Image";
import { Spacer } from "../../Spacer";
import { createUniversalSettings, commonPropMeta, PropMetaMap, PROP_GROUPS } from "../../../editor/settings";
import { useAnimation, UseAnimationProps } from "../../../../hooks/useAnimation";

interface ProductShowcaseSectionProps {
    backgroundColor?: string;
    paddingTop?: number;
    paddingBottom?: number;
    containerWidth?: number;
    cardBgColor?: string;
    accentColor?: string;
    products?: { name: string; price: string; image: string; badge?: string; badgeColor?: string }[];
}

interface FullProductShowcaseSectionProps extends ProductShowcaseSectionProps, UseAnimationProps { }

const propMeta: PropMetaMap = {
    backgroundColor: {
        type: 'color',
        label: 'Background Color',
        group: PROP_GROUPS.COLORS,
    },
    paddingTop: {
        type: 'range',
        label: 'Padding Top',
        group: PROP_GROUPS.LAYOUT,
        min: 0,
        max: 200,
        step: 4,
    },
    paddingBottom: {
        type: 'range',
        label: 'Padding Bottom',
        group: PROP_GROUPS.LAYOUT,
        min: 0,
        max: 200,
        step: 4,
    },
    containerWidth: {
        type: 'range',
        label: 'Container Width',
        group: PROP_GROUPS.LAYOUT,
        min: 800,
        max: 1600,
        step: 10,
    },
    cardBgColor: {
        type: 'color',
        label: 'Card Background',
        group: PROP_GROUPS.COLORS,
    },
    accentColor: {
        type: 'color',
        label: 'Accent Color',
        group: PROP_GROUPS.COLORS,
    },
    products: {
        type: 'array',
        label: 'Products',
        group: PROP_GROUPS.CONTENT,
        arrayItemSchema: {
            name: { type: 'text', label: 'Name' },
            price: { type: 'text', label: 'Price' },
            image: { type: 'image', label: 'Image URL' },
            badge: { type: 'text', label: 'Badge Text' },
            badgeColor: { type: 'color', label: 'Badge Color' },
        }
    },
    ...commonPropMeta.animationProps,
};

export const ProductShowcaseSection = ({
    backgroundColor = "var(--section-bg)",
    paddingTop = 80,
    paddingBottom = 80,
    containerWidth = 1152,
    cardBgColor = "var(--section-card-bg)",
    accentColor = "#7c3aed",
    products = [
        { name: "Pro Headphones", price: "$299", image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300", badge: "New" },
        { name: "Smart Watch", price: "$199", image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300", badge: "Sale", badgeColor: "#ef4444" },
        { name: "Wireless Earbuds", price: "$149", image: "https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?w=300" },
        { name: "Portable Speaker", price: "$89", image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=300", badge: "Popular", badgeColor: "#22c55e" }
    ],
    ...animationProps
}: FullProductShowcaseSectionProps) => {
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
            className={animationClassName}
            style={{
                backgroundColor,
                paddingTop: `${paddingTop}px`,
                paddingBottom: `${paddingBottom}px`,
                paddingLeft: '32px',
                paddingRight: '32px',
                ...animationStyles
            }}
        >
            <div style={{ maxWidth: `${containerWidth}px` }} className="mx-auto">
                <Element
                    is={Container}
                    id="products-header"
                    backgroundColor="transparent"
                    padding={0}
                    flexDirection="column"
                    alignItems="center"
                    gap={12}
                    canvas
                >
                    <Element is={Heading} id="products-title" text="Featured Products" level={2} textAlign="center" color="var(--section-text)" />
                    <Element is={Text} id="products-subtitle" text="Discover our bestselling items" fontSize={18} textAlign="center" color="var(--section-text-muted)" />
                </Element>

                <Element is={Spacer} id="products-spacer" height={48} />

                <Element
                    is={Container}
                    id="products-grid"
                    backgroundColor="transparent"
                    padding={0}
                    flexDirection="row"
                    justifyContent="center"
                    gap={24}
                    canvas
                >
                    {products.map((product, index) => (
                        <Container key={index} backgroundColor={cardBgColor} padding={0} borderRadius={16} flexDirection="column" gap={0}>
                            <Container backgroundColor="transparent" padding={16} flexDirection="column" alignItems="center">
                                {product.badge && (
                                    <Badge text={product.badge} backgroundColor={product.badgeColor || accentColor} textColor="#ffffff" />
                                )}
                                <Image src={product.image} width="150px" height="150px" borderRadius={8} />
                            </Container>
                            <Container backgroundColor="transparent" padding={16} flexDirection="column" gap={4}>
                                <Text text={product.name} fontSize={16} fontWeight="600" color="var(--section-text)" />
                                <Text text={product.price} fontSize={18} fontWeight="bold" color={accentColor} />
                            </Container>
                        </Container>
                    ))}
                </Element>
            </div>
        </section>
    );
};

ProductShowcaseSection.craft = {
    displayName: "Products",
    props: {
        backgroundColor: "var(--section-bg)",
        paddingTop: 80,
        paddingBottom: 80,
        containerWidth: 1152,
        cardBgColor: "var(--section-card-bg)",
        accentColor: "#7c3aed",
        products: [
            { name: "Pro Headphones", price: "$299", image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300", badge: "New" },
            { name: "Smart Watch", price: "$199", image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300", badge: "Sale", badgeColor: "#ef4444" },
            { name: "Wireless Earbuds", price: "$149", image: "https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?w=300" },
            { name: "Portable Speaker", price: "$89", image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=300", badge: "Popular", badgeColor: "#22c55e" }
        ],
    },
    related: {
        settings: createUniversalSettings(propMeta),
    },
};
