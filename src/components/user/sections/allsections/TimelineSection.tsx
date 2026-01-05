"use client";

import React, { useCallback } from "react";
import { useNode, Element } from "@craftjs/core";
import { Container } from "../../Container";
import { Heading } from "../../Heading";
import { Spacer } from "../../Spacer";
import { DynamicCard, DynamicItemsGrid } from "../../DynamicCard";
import { createUniversalSettings, commonPropMeta, PropMetaMap, PROP_GROUPS, commonCardStyleMeta, defaultCardStyleProps } from "../../../editor/settings";
import { useAnimation, UseAnimationProps } from "../../../../hooks/useAnimation";

interface TimelineItem { year: string; title: string; company: string; description: string; }

interface TimelineSectionProps {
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
    companyColor?: string;
    descriptionColor?: string;
    items?: TimelineItem[];
}

interface FullTimelineSectionProps extends TimelineSectionProps, UseAnimationProps { }

const propMeta: PropMetaMap = {
    backgroundColor: { type: 'color', label: 'Background Color', group: PROP_GROUPS.COLORS },
    paddingTop: { type: 'range', label: 'Padding Top', group: PROP_GROUPS.LAYOUT, min: 0, max: 200, step: 4 },
    paddingBottom: { type: 'range', label: 'Padding Bottom', group: PROP_GROUPS.LAYOUT, min: 0, max: 200, step: 4 },
    containerWidth: { type: 'range', label: 'Container Width', group: PROP_GROUPS.LAYOUT, min: 400, max: 1200, step: 10 },
    ...commonCardStyleMeta,
    accentColor: { type: 'color', label: 'Accent Color', group: PROP_GROUPS.COLORS },
    titleColor: { type: 'color', label: 'Title Color', group: PROP_GROUPS.TYPOGRAPHY },
    titleSize: { type: 'range', label: 'Title Size', group: PROP_GROUPS.TYPOGRAPHY, min: 14, max: 28, step: 1 },
    companyColor: { type: 'color', label: 'Company Color', group: PROP_GROUPS.TYPOGRAPHY },
    descriptionColor: { type: 'color', label: 'Description Color', group: PROP_GROUPS.TYPOGRAPHY },
    items: {
        type: 'array', label: 'Timeline Items', group: PROP_GROUPS.ITEMS,
        arrayItemSchema: {
            year: { type: 'text', label: 'Year / Period' },
            title: { type: 'text', label: 'Job Title / Milestone' },
            company: { type: 'text', label: 'Company / Institution' },
            description: { type: 'textarea', label: 'Description' },
        }
    },
    ...commonPropMeta.animationProps,
};

const defaultProps = {
    backgroundColor: "var(--section-bg)",
    paddingTop: 80,
    paddingBottom: 80,
    containerWidth: 896,
    ...defaultCardStyleProps,
    cardPadding: 24,
    cardGap: 32,
    accentColor: "#7c3aed",
    titleColor: "var(--section-text)",
    titleSize: 20,
    companyColor: "#7c3aed",
    descriptionColor: "var(--section-text-muted)",
    items: [
        { year: "2024", title: "Senior Developer", company: "Tech Corp", description: "Leading frontend development team" },
        { year: "2022", title: "Full Stack Developer", company: "StartupXYZ", description: "Built scalable web applications" },
        { year: "2020", title: "Junior Developer", company: "WebAgency", description: "Started my development career" },
        { year: "2019", title: "Computer Science Degree", company: "University", description: "Graduated with honors" }
    ],
};

export const TimelineSection = ({ ...animationProps }: Partial<FullTimelineSectionProps>) => {
    const {
        connectors: { connect, drag },
        backgroundColor, paddingTop, paddingBottom, containerWidth,
        cardBgColor, cardPadding, cardBorderRadius, cardBorder, cardShadow, cardGap,
        accentColor, titleColor, titleSize, companyColor, descriptionColor, items,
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
        companyColor: node.data.props.companyColor ?? defaultProps.companyColor,
        descriptionColor: node.data.props.descriptionColor ?? defaultProps.descriptionColor,
        items: node.data.props.items ?? defaultProps.items,
    }));

    const { elementRef, animationStyles, animationClassName } = useAnimation(animationProps);
    const nodeRef = useCallback((node: HTMLElement | null) => { if (node) connect(drag(node)); }, [connect, drag]);
    const handleCardClick = (e: React.MouseEvent, index: number) => { e.stopPropagation(); setProp((props: Record<string, unknown>) => { props.selectedItemIndex = index; }); };

    return (
        <section ref={(node) => { nodeRef(node); elementRef.current = node; }} className={animationClassName}
            style={{ backgroundColor, paddingTop: `${paddingTop}px`, paddingBottom: `${paddingBottom}px`, paddingLeft: '32px', paddingRight: '32px', ...animationStyles }}>
            <div style={{ maxWidth: `${containerWidth}px` }} className="mx-auto">
                <Element is={Container} id="timeline-header" backgroundColor="transparent" padding={0} flexDirection="column" alignItems="center" gap={12} canvas>
                    <Element is={Heading} id="timeline-title" text="Experience" level={2} textAlign="center" color="var(--section-text)" />
                </Element>
                <Element is={Spacer} id="timeline-spacer" height={48} />
                <DynamicItemsGrid gap={cardGap}>
                    {items.map((item: TimelineItem, index: number) => (
                        <DynamicCard key={index} index={index} onClick={handleCardClick} backgroundColor={cardBgColor} padding={cardPadding} borderRadius={cardBorderRadius} border={cardBorder} boxShadow={cardShadow} gap={8} minWidth="100%">
                            <span style={{ backgroundColor: `${accentColor}20`, color: accentColor, padding: '4px 8px', borderRadius: '4px', fontSize: '12px', fontWeight: 500, width: 'fit-content' }}>{item.year}</span>
                            <p style={{ fontSize: `${titleSize}px`, fontWeight: 'bold', color: titleColor, margin: 0 }}>{item.title}</p>
                            <p style={{ fontSize: '14px', fontWeight: 500, color: companyColor, margin: 0 }}>{item.company}</p>
                            <p style={{ fontSize: '14px', color: descriptionColor, margin: 0 }}>{item.description}</p>
                        </DynamicCard>
                    ))}
                </DynamicItemsGrid>
            </div>
        </section>
    );
};

TimelineSection.craft = { displayName: "Timeline", props: defaultProps, related: { settings: createUniversalSettings(propMeta) } };
