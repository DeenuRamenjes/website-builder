"use client";

import React, { useCallback } from "react";
import { useNode, Element } from "@craftjs/core";
import { Container } from "../../Container";
import { Heading } from "../../Heading";
import { Text } from "../../Text";
import { Button } from "../../Button";
import { Spacer } from "../../Spacer";
import { DynamicCard, DynamicItemsGrid } from "../../DynamicCard";
import { createUniversalSettings, commonPropMeta, PropMetaMap, PROP_GROUPS, commonCardStyleMeta, defaultCardStyleProps } from "../../../editor/settings";
import { useAnimation, UseAnimationProps } from "../../../../hooks/useAnimation";

interface BlogPost { title: string; category: string; emoji: string; date: string; readTime: string; }

interface BlogSectionProps {
    backgroundColor?: string;
    paddingTop?: number;
    paddingBottom?: number;
    containerWidth?: number;
    cardBgColor?: string;
    cardPadding?: number;
    cardBorderRadius?: number;
    cardBorder?: string;
    cardShadow?: string;
    cardGap?: number;
    accentColor?: string;
    titleColor?: string;
    titleSize?: number;
    emojiSize?: number;
    posts?: BlogPost[];
}

interface FullBlogSectionProps extends BlogSectionProps, UseAnimationProps { }

const propMeta: PropMetaMap = {
    backgroundColor: { type: 'color', label: 'Background Color', group: PROP_GROUPS.COLORS },
    paddingTop: { type: 'range', label: 'Padding Top', group: PROP_GROUPS.LAYOUT, min: 0, max: 200, step: 4 },
    paddingBottom: { type: 'range', label: 'Padding Bottom', group: PROP_GROUPS.LAYOUT, min: 0, max: 200, step: 4 },
    containerWidth: { type: 'range', label: 'Container Width', group: PROP_GROUPS.LAYOUT, min: 800, max: 1600, step: 10 },
    ...commonCardStyleMeta,
    accentColor: { type: 'color', label: 'Accent Color', group: PROP_GROUPS.COLORS },
    titleColor: { type: 'color', label: 'Title Color', group: PROP_GROUPS.TYPOGRAPHY },
    titleSize: { type: 'range', label: 'Title Size', group: PROP_GROUPS.TYPOGRAPHY, min: 14, max: 28, step: 1 },
    emojiSize: { type: 'range', label: 'Emoji Size', group: PROP_GROUPS.TYPOGRAPHY, min: 24, max: 72, step: 4 },
    posts: {
        type: 'array', label: 'Blog Posts', group: PROP_GROUPS.ITEMS,
        arrayItemSchema: {
            title: { type: 'text', label: 'Post Title' },
            category: { type: 'text', label: 'Category' },
            emoji: { type: 'text', label: 'Emoji' },
            date: { type: 'text', label: 'Date' },
            readTime: { type: 'text', label: 'Read Time' },
        }
    },
    ...commonPropMeta.animationProps,
};

const defaultProps = {
    backgroundColor: "var(--section-bg)",
    paddingTop: 80,
    paddingBottom: 80,
    containerWidth: 1152,
    ...defaultCardStyleProps,
    cardPadding: 40,
    accentColor: "#7c3aed",
    titleColor: "var(--section-text)",
    titleSize: 18,
    emojiSize: 48,
    posts: [
        { title: "The Future of Web Design in 2024", category: "Design", emoji: "📝", date: "Jan 15, 2024", readTime: "5 min read" },
        { title: "Why Next.js is Taking Over", category: "Development", emoji: "💻", date: "Jan 10, 2024", readTime: "8 min read" },
        { title: "Growing Your Startup in a Recession", category: "Business", emoji: "📈", date: "Jan 5, 2024", readTime: "6 min read" }
    ],
};

export const BlogSection = ({ ...animationProps }: Partial<FullBlogSectionProps>) => {
    const {
        connectors: { connect, drag },
        backgroundColor, paddingTop, paddingBottom, containerWidth,
        cardBgColor, cardPadding, cardBorderRadius, cardBorder, cardShadow, cardGap,
        accentColor, titleColor, titleSize, emojiSize, posts,
        actions: { setProp },
    } = useNode((node) => ({
        backgroundColor: node.data.props.backgroundColor ?? defaultProps.backgroundColor,
        paddingTop: node.data.props.paddingTop ?? defaultProps.paddingTop,
        paddingBottom: node.data.props.paddingBottom ?? defaultProps.paddingBottom,
        containerWidth: node.data.props.containerWidth ?? defaultProps.containerWidth,
        cardBgColor: node.data.props.cardBgColor ?? defaultProps.cardBgColor,
        cardPadding: node.data.props.cardPadding ?? defaultProps.cardPadding,
        cardBorderRadius: node.data.props.cardBorderRadius ?? defaultProps.cardBorderRadius,
        cardBorder: node.data.props.cardBorder ?? defaultProps.cardBorder,
        cardShadow: node.data.props.cardShadow ?? defaultProps.cardShadow,
        cardGap: node.data.props.cardGap ?? defaultProps.cardGap,
        accentColor: node.data.props.accentColor ?? defaultProps.accentColor,
        titleColor: node.data.props.titleColor ?? defaultProps.titleColor,
        titleSize: node.data.props.titleSize ?? defaultProps.titleSize,
        emojiSize: node.data.props.emojiSize ?? defaultProps.emojiSize,
        posts: node.data.props.posts ?? defaultProps.posts,
    }));

    const { elementRef, animationStyles, animationClassName } = useAnimation(animationProps);
    const nodeRef = useCallback((node: HTMLElement | null) => { if (node) connect(drag(node)); }, [connect, drag]);
    const handleCardClick = (e: React.MouseEvent, index: number) => { e.stopPropagation(); setProp((props: Record<string, unknown>) => { props.selectedItemIndex = index; }); };

    return (
        <section ref={(node) => { nodeRef(node); elementRef.current = node; }} className={animationClassName}
            style={{ backgroundColor, paddingTop: `${paddingTop}px`, paddingBottom: `${paddingBottom}px`, paddingLeft: '32px', paddingRight: '32px', ...animationStyles }}>
            <div style={{ maxWidth: `${containerWidth}px` }} className="mx-auto">
                <Element is={Container} id="blog-header" backgroundColor="transparent" padding={0} flexDirection="row" justifyContent="space-between" alignItems="center" canvas>
                    <Element is={Container} id="blog-header-text" backgroundColor="transparent" padding={0} flexDirection="column" gap={8} canvas>
                        <Element is={Heading} id="blog-title" text="Latest Articles" level={2} color="var(--section-text)" />
                        <Element is={Text} id="blog-subtitle" text="Insights and updates from our team" fontSize={16} color="var(--section-text-muted)" />
                    </Element>
                    <Element is={Button} id="blog-view-all" text="View All" variant="outline" />
                </Element>
                <Element is={Spacer} id="blog-spacer" height={48} />
                <DynamicItemsGrid gap={cardGap}>
                    {posts.map((post: BlogPost, index: number) => (
                        <DynamicCard key={index} index={index} onClick={handleCardClick} backgroundColor="transparent" padding={0} borderRadius={0} border="none" boxShadow="none" gap={12} flex="1" minWidth="280px" maxWidth="350px">
                            <div style={{ backgroundColor: cardBgColor, padding: `${cardPadding}px`, borderRadius: `${cardBorderRadius}px`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <span style={{ fontSize: `${emojiSize}px` }}>{post.emoji}</span>
                            </div>
                            <span style={{ backgroundColor: `${accentColor}20`, color: accentColor, padding: '4px 8px', borderRadius: '4px', fontSize: '12px', fontWeight: 500, width: 'fit-content' }}>{post.category}</span>
                            <p style={{ fontSize: `${titleSize}px`, fontWeight: 'bold', color: titleColor, margin: 0 }}>{post.title}</p>
                            <div style={{ display: 'flex', gap: '8px' }}>
                                <span style={{ fontSize: '14px', color: 'var(--section-text-muted)' }}>{post.date}</span>
                                <span style={{ fontSize: '14px', color: 'var(--section-text-muted)' }}>•</span>
                                <span style={{ fontSize: '14px', color: 'var(--section-text-muted)' }}>{post.readTime}</span>
                            </div>
                        </DynamicCard>
                    ))}
                </DynamicItemsGrid>
            </div>
        </section>
    );
};

BlogSection.craft = { displayName: "Blog", props: defaultProps, related: { settings: createUniversalSettings(propMeta) } };
