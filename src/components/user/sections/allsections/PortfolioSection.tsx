"use client";

import React, { useCallback } from "react";
import { useNode, Element } from "@craftjs/core";
import { Container } from "../../Container";
import { Heading } from "../../Heading";
import { Text } from "../../Text";
import { Spacer } from "../../Spacer";
import { DynamicCard, DynamicItemsGrid } from "../../DynamicCard";
import { createUniversalSettings, commonPropMeta, PropMetaMap, PROP_GROUPS, commonCardStyleMeta, defaultCardStyleProps } from "../../../editor/settings";
import { useAnimation, UseAnimationProps } from "../../../../hooks/useAnimation";

interface ProjectItem { title: string; category: string; image: string; }

interface PortfolioSectionProps {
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
    projects?: ProjectItem[];
}

interface FullPortfolioSectionProps extends PortfolioSectionProps, UseAnimationProps { }

const propMeta: PropMetaMap = {
    backgroundColor: { type: 'color', label: 'Background Color', group: PROP_GROUPS.COLORS },
    paddingTop: { type: 'range', label: 'Padding Top', group: PROP_GROUPS.LAYOUT, min: 0, max: 200, step: 4 },
    paddingBottom: { type: 'range', label: 'Padding Bottom', group: PROP_GROUPS.LAYOUT, min: 0, max: 200, step: 4 },
    containerWidth: { type: 'range', label: 'Container Width', group: PROP_GROUPS.LAYOUT, min: 800, max: 1600, step: 10 },
    ...commonCardStyleMeta,
    accentColor: { type: 'color', label: 'Accent Color', group: PROP_GROUPS.COLORS },
    titleColor: { type: 'color', label: 'Title Color', group: PROP_GROUPS.TYPOGRAPHY },
    titleSize: { type: 'range', label: 'Title Size', group: PROP_GROUPS.TYPOGRAPHY, min: 14, max: 28, step: 1 },
    projects: {
        type: 'array', label: 'Projects', group: PROP_GROUPS.ITEMS,
        arrayItemSchema: {
            title: { type: 'text', label: 'Project Title' },
            category: { type: 'text', label: 'Category' },
            image: { type: 'image', label: 'Project Image' },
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
    cardPadding: 0,
    cardBorderRadius: 16,
    accentColor: "#7c3aed",
    titleColor: "var(--section-text)",
    titleSize: 18,
    projects: [
        { title: "Project 1", category: "Web Design", image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800" },
        { title: "Project 2", category: "Mobile App", image: "https://images.unsplash.com/photo-1614850523459-c2f4c699c52e?w=800" },
        { title: "Project 3", category: "Branding", image: "https://images.unsplash.com/photo-1579546929518-9e396f3cc809?w=800" }
    ],
};

export const PortfolioSection = ({ ...animationProps }: Partial<FullPortfolioSectionProps>) => {
    const {
        connectors: { connect, drag },
        backgroundColor, paddingTop, paddingBottom, containerWidth,
        cardBgColor, cardPadding, cardBorderRadius, cardBorder, cardShadow, cardGap,
        accentColor, titleColor, titleSize, projects,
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
        projects: node.data.props.projects ?? defaultProps.projects,
    }));

    const { elementRef, animationStyles, animationClassName } = useAnimation(animationProps);
    const nodeRef = useCallback((node: HTMLElement | null) => { if (node) connect(drag(node)); }, [connect, drag]);
    const handleCardClick = (e: React.MouseEvent, index: number) => { e.stopPropagation(); setProp((props: Record<string, unknown>) => { props.selectedItemIndex = index; }); };

    return (
        <section ref={(node) => { nodeRef(node); elementRef.current = node; }} className={animationClassName}
            style={{ backgroundColor, paddingTop: `${paddingTop}px`, paddingBottom: `${paddingBottom}px`, paddingLeft: '32px', paddingRight: '32px', ...animationStyles }}>
            <div style={{ maxWidth: `${containerWidth}px` }} className="mx-auto">
                <Element is={Container} id="portfolio-header" backgroundColor="transparent" padding={0} flexDirection="column" alignItems="center" gap={12} canvas>
                    <Element is={Heading} id="portfolio-title" text="My Portfolio" level={2} textAlign="center" color="var(--section-text)" />
                    <Element is={Text} id="portfolio-subtitle" text="Check out my latest works and projects" fontSize={18} textAlign="center" color="var(--section-text-muted)" />
                </Element>
                <Element is={Spacer} id="portfolio-spacer" height={48} />
                <DynamicItemsGrid gap={cardGap}>
                    {projects.map((project: ProjectItem, index: number) => (
                        <DynamicCard key={index} index={index} onClick={handleCardClick} backgroundColor={cardBgColor} padding={cardPadding} borderRadius={cardBorderRadius} border={cardBorder} boxShadow={cardShadow} gap={0} flex="1" minWidth="280px" maxWidth="380px">
                            <img src={project.image} alt={project.title} style={{ width: '100%', height: '200px', objectFit: 'cover', borderRadius: `${cardBorderRadius}px ${cardBorderRadius}px 0 0` }} />
                            <div style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                <span style={{ backgroundColor: `${accentColor}20`, color: accentColor, padding: '4px 8px', borderRadius: '4px', fontSize: '12px', fontWeight: 500, width: 'fit-content' }}>{project.category}</span>
                                <p style={{ fontSize: `${titleSize}px`, fontWeight: 'bold', color: titleColor, margin: 0 }}>{project.title}</p>
                            </div>
                        </DynamicCard>
                    ))}
                </DynamicItemsGrid>
            </div>
        </section>
    );
};

PortfolioSection.craft = { displayName: "Portfolio", props: defaultProps, related: { settings: createUniversalSettings(propMeta) } };
