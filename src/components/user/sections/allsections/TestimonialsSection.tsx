"use client";

import React, { useCallback } from "react";
import { useNode, Element } from "@craftjs/core";
import { Container } from "../../Container";
import { Heading } from "../../Heading";
import { Text } from "../../Text";
import { Spacer } from "../../Spacer";
import { SimpleContainer, SimpleText, SimpleIcon, SimpleAvatar } from "../../SimpleComponents";
import { createUniversalSettings, commonPropMeta, PropMetaMap, PROP_GROUPS } from "../../../editor/settings";
import { useAnimation, UseAnimationProps } from "../../../../hooks/useAnimation";

interface TestimonialItem {
    name: string;
    role: string;
    quote: string;
    initials: string;
    stars: number;
}

interface TestimonialsSectionProps {
    backgroundColor?: string;
    paddingTop?: number;
    paddingBottom?: number;
    containerWidth?: number;
    cardBgColor?: string;
    accentColor?: string;
    starColor?: string;
    testimonials?: TestimonialItem[];
}

interface FullTestimonialsSectionProps extends TestimonialsSectionProps, UseAnimationProps { }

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
    // Card Styles
    cardBgColor: {
        type: 'color',
        label: 'Card Background',
        group: PROP_GROUPS.COLORS,
    },
    cardPadding: {
        type: 'range',
        label: 'Card Padding',
        group: PROP_GROUPS.LAYOUT,
        min: 8,
        max: 64,
        step: 4,
    },
    cardBorderRadius: {
        type: 'range',
        label: 'Card Border Radius',
        group: PROP_GROUPS.LAYOUT,
        min: 0,
        max: 32,
        step: 2,
    },
    cardBorder: {
        type: 'text',
        label: 'Card Border',
        group: PROP_GROUPS.LAYOUT,
    },
    cardShadow: {
        type: 'select',
        label: 'Card Shadow',
        group: PROP_GROUPS.LAYOUT,
        options: [
            { label: 'None', value: 'none' },
            { label: 'Small', value: '0 2px 8px rgba(0,0,0,0.1)' },
            { label: 'Medium', value: '0 4px 16px rgba(0,0,0,0.15)' },
            { label: 'Large', value: '0 8px 32px rgba(0,0,0,0.2)' },
        ],
    },
    accentColor: {
        type: 'color',
        label: 'Accent Color',
        group: PROP_GROUPS.COLORS,
    },
    starColor: {
        type: 'color',
        label: 'Star Color',
        group: PROP_GROUPS.COLORS,
    },
    // Text Styles
    quoteColor: {
        type: 'color',
        label: 'Quote Color',
        group: PROP_GROUPS.TYPOGRAPHY,
    },
    quoteSize: {
        type: 'range',
        label: 'Quote Size',
        group: PROP_GROUPS.TYPOGRAPHY,
        min: 12,
        max: 24,
        step: 1,
    },
    nameColor: {
        type: 'color',
        label: 'Name Color',
        group: PROP_GROUPS.TYPOGRAPHY,
    },
    nameSize: {
        type: 'range',
        label: 'Name Size',
        group: PROP_GROUPS.TYPOGRAPHY,
        min: 12,
        max: 24,
        step: 1,
    },
    roleColor: {
        type: 'color',
        label: 'Role Color',
        group: PROP_GROUPS.TYPOGRAPHY,
    },
    roleSize: {
        type: 'range',
        label: 'Role Size',
        group: PROP_GROUPS.TYPOGRAPHY,
        min: 10,
        max: 18,
        step: 1,
    },
    testimonials: {
        type: 'array',
        label: 'Testimonials',
        group: PROP_GROUPS.ITEMS,
        arrayItemSchema: {
            name: { type: 'text', label: 'Author Name' },
            role: { type: 'text', label: 'Author Role' },
            quote: { type: 'textarea', label: 'Quote' },
            initials: { type: 'text', label: 'Author Initials' },
            stars: { type: 'range', label: 'Stars', min: 1, max: 5, step: 1 },
        }
    },
    ...commonPropMeta.animationProps,
};

export const TestimonialsSection = ({
    ...animationProps
}: Partial<FullTestimonialsSectionProps>) => {
    // Subscribe to props via useNode to ensure re-renders when setProp is called
    const {
        connectors: { connect, drag },
        id: nodeId,
        testimonials,
        backgroundColor,
        paddingTop,
        paddingBottom,
        containerWidth,
        cardBgColor,
        cardPadding,
        cardBorderRadius,
        cardBorder,
        cardShadow,
        accentColor,
        starColor,
        quoteColor,
        quoteSize,
        nameColor,
        nameSize,
        roleColor,
        roleSize,
        actions: { setProp },
    } = useNode((node) => ({
        id: node.id,
        testimonials: node.data.props.testimonials ?? [
            { name: "Jane Doe", role: "CEO at TechFlow", quote: "PageCraft has completely transformed how we build marketing pages.", initials: "JD", stars: 5 },
            { name: "Alex Smith", role: "Product Designer", quote: "The dragging experience is better than any other builder I've used.", initials: "AS", stars: 5 },
            { name: "Mark Koh", role: "Marketing Lead", quote: "Finally a builder that gives us the flexibility we need.", initials: "MK", stars: 5 }
        ],
        backgroundColor: node.data.props.backgroundColor ?? "var(--section-bg-alt)",
        paddingTop: node.data.props.paddingTop ?? 80,
        paddingBottom: node.data.props.paddingBottom ?? 80,
        containerWidth: node.data.props.containerWidth ?? 1152,
        cardBgColor: node.data.props.cardBgColor ?? "var(--section-card-bg)",
        cardPadding: node.data.props.cardPadding ?? 32,
        cardBorderRadius: node.data.props.cardBorderRadius ?? 16,
        cardBorder: node.data.props.cardBorder ?? "none",
        cardShadow: node.data.props.cardShadow ?? "none",
        accentColor: node.data.props.accentColor ?? "#7c3aed",
        starColor: node.data.props.starColor ?? "#eab308",
        quoteColor: node.data.props.quoteColor ?? "var(--section-text)",
        quoteSize: node.data.props.quoteSize ?? 16,
        nameColor: node.data.props.nameColor ?? "var(--section-text)",
        nameSize: node.data.props.nameSize ?? 16,
        roleColor: node.data.props.roleColor ?? "var(--section-text-muted)",
        roleSize: node.data.props.roleSize ?? 12,
    }));

    const { elementRef, animationStyles, animationClassName } = useAnimation(animationProps);

    const nodeRef = useCallback(
        (node: HTMLElement | null) => {
            if (node) connect(drag(node));
        },
        [connect, drag]
    );

    // Handle clicking on a testimonial card
    const handleCardClick = (e: React.MouseEvent, index: number) => {
        e.stopPropagation();
        // Store the selected item index in props so ArrayEditor can use it
        setProp((props: Record<string, unknown>) => {
            props.selectedItemIndex = index;
        });
    };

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
                    id="testimonials-header"
                    backgroundColor="transparent"
                    padding={0}
                    flexDirection="column"
                    alignItems="center"
                    gap={12}
                    canvas
                >
                    <Element is={Heading} id="testimonials-title" text="What Our Clients Say" level={2} textAlign="center" color="var(--section-text)" />
                    <Element is={Text} id="testimonials-subtitle" text="Real feedback from businesses like yours" fontSize={18} textAlign="center" color="var(--section-text-muted)" />
                </Element>

                <Element is={Spacer} id="testimonials-spacer" height={48} />

                {/* Using plain div instead of Element canvas to avoid Craft.js interference with dynamic children */}
                <div
                    style={{
                        display: 'flex',
                        flexDirection: 'row',
                        justifyContent: 'center',
                        gap: '24px',
                        flexWrap: 'wrap',
                    }}
                >
                    {testimonials.map((testimonial: TestimonialItem, index: number) => (
                        <div
                            key={index}
                            onClick={(e) => handleCardClick(e, index)}
                            style={{
                                backgroundColor: cardBgColor,
                                padding: `${cardPadding}px`,
                                borderRadius: `${cardBorderRadius}px`,
                                border: cardBorder,
                                boxShadow: cardShadow,
                                display: 'flex',
                                flexDirection: 'column',
                                gap: '16px',
                                cursor: 'pointer',
                                transition: 'transform 0.2s, box-shadow 0.2s',
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.transform = 'translateY(-2px)';
                                if (cardShadow === 'none') {
                                    e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.15)';
                                }
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.transform = 'translateY(0)';
                                e.currentTarget.style.boxShadow = cardShadow;
                            }}
                        >
                            {/* Stars */}
                            <div style={{ display: 'flex', gap: '4px' }}>
                                {Array.from({ length: testimonial.stars }).map((_, sIndex) => (
                                    <svg key={sIndex} width="14" height="14" viewBox="0 0 24 24" fill={starColor} stroke={starColor} strokeWidth="2">
                                        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                                    </svg>
                                ))}
                            </div>
                            {/* Quote */}
                            <p style={{ fontSize: `${quoteSize}px`, color: quoteColor, margin: 0, lineHeight: 1.5 }}>
                                &quot;{testimonial.quote}&quot;
                            </p>
                            {/* Author */}
                            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                <div
                                    style={{
                                        width: '48px',
                                        height: '48px',
                                        borderRadius: '50%',
                                        backgroundColor: `${accentColor}20`,
                                        color: accentColor,
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        fontSize: '16px',
                                        fontWeight: 600,
                                    }}
                                >
                                    {testimonial.initials}
                                </div>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                                    <p style={{ fontSize: `${nameSize}px`, fontWeight: 600, color: nameColor, margin: 0 }}>
                                        {testimonial.name}
                                    </p>
                                    <p style={{ fontSize: `${roleSize}px`, color: roleColor, margin: 0 }}>
                                        {testimonial.role}
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

TestimonialsSection.craft = {
    displayName: "Testimonials Section",
    props: {
        backgroundColor: "var(--section-bg-alt)",
        paddingTop: 80,
        paddingBottom: 80,
        containerWidth: 1152,
        // Card Styles
        cardBgColor: "var(--section-card-bg)",
        cardPadding: 32,
        cardBorderRadius: 16,
        cardBorder: "none",
        cardShadow: "none",
        accentColor: "#7c3aed",
        starColor: "#eab308",
        // Text Styles
        quoteColor: "var(--section-text)",
        quoteSize: 16,
        nameColor: "var(--section-text)",
        nameSize: 16,
        roleColor: "var(--section-text-muted)",
        roleSize: 12,
        testimonials: [
            {
                name: "Jane Doe",
                role: "CEO at TechFlow",
                quote: "PageCraft has completely transformed how we build marketing pages. Its incredibly intuitive and fast.",
                initials: "JD",
                stars: 5,
            },
            {
                name: "Alex Smith",
                role: "Product Designer",
                quote: "The dragging experience is better than any other builder I ve used. The smooth transitions are a nice touch.",
                initials: "AS",
                stars: 5,
            },
            {
                name: "Mark Koh",
                role: "Marketing Lead",
                quote: "Finally a builder that gives us the flexibility we need without cluttering the interface. Highly recommended!",
                initials: "MK",
                stars: 5,
            }
        ],
    },
    related: {
        settings: createUniversalSettings(propMeta),
    },
};
