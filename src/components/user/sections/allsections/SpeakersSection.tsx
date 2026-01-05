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

interface Speaker { name: string; role: string; topic: string; image: string; }

interface SpeakersSectionProps {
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
    nameColor?: string;
    nameSize?: number;
    imageSize?: number;
    speakers?: Speaker[];
}

interface FullSpeakersSectionProps extends SpeakersSectionProps, UseAnimationProps { }

const propMeta: PropMetaMap = {
    backgroundColor: { type: 'color', label: 'Background Color', group: PROP_GROUPS.COLORS },
    paddingTop: { type: 'range', label: 'Padding Top', group: PROP_GROUPS.LAYOUT, min: 0, max: 200, step: 4 },
    paddingBottom: { type: 'range', label: 'Padding Bottom', group: PROP_GROUPS.LAYOUT, min: 0, max: 200, step: 4 },
    containerWidth: { type: 'range', label: 'Container Width', group: PROP_GROUPS.LAYOUT, min: 800, max: 1600, step: 10 },
    ...commonCardStyleMeta,
    accentColor: { type: 'color', label: 'Accent Color', group: PROP_GROUPS.COLORS },
    nameColor: { type: 'color', label: 'Name Color', group: PROP_GROUPS.TYPOGRAPHY },
    nameSize: { type: 'range', label: 'Name Size', group: PROP_GROUPS.TYPOGRAPHY, min: 14, max: 28, step: 1 },
    imageSize: { type: 'range', label: 'Image Size', group: PROP_GROUPS.LAYOUT, min: 64, max: 160, step: 8 },
    speakers: {
        type: 'array', label: 'Speakers', group: PROP_GROUPS.ITEMS,
        arrayItemSchema: {
            name: { type: 'text', label: 'Name' },
            role: { type: 'text', label: 'Role' },
            topic: { type: 'text', label: 'Topic' },
            image: { type: 'image', label: 'Image URL' },
        }
    },
    ...commonPropMeta.animationProps,
};

const defaultProps = {
    backgroundColor: "var(--section-bg-alt)",
    paddingTop: 80,
    paddingBottom: 80,
    containerWidth: 1152,
    ...defaultCardStyleProps,
    cardPadding: 24,
    accentColor: "#7c3aed",
    nameColor: "var(--section-text)",
    nameSize: 18,
    imageSize: 96,
    speakers: [
        { name: "John Smith", role: "CEO, TechCorp", topic: "Future of Innovation", image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=200" },
        { name: "Sarah Johnson", role: "AI Researcher", topic: "Machine Learning 2024", image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200" },
        { name: "Mike Chen", role: "Staff Engineer", topic: "Scaling Systems", image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200" },
        { name: "Emily Davis", role: "Product Lead", topic: "User Experience", image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200" }
    ],
};

export const SpeakersSection = ({ ...animationProps }: Partial<FullSpeakersSectionProps>) => {
    const {
        connectors: { connect, drag },
        backgroundColor, paddingTop, paddingBottom, containerWidth,
        cardBgColor, cardPadding, cardBorderRadius, cardBorder, cardShadow, cardGap,
        accentColor, nameColor, nameSize, imageSize, speakers,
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
        nameColor: node.data.props.nameColor ?? defaultProps.nameColor,
        nameSize: node.data.props.nameSize ?? defaultProps.nameSize,
        imageSize: node.data.props.imageSize ?? defaultProps.imageSize,
        speakers: node.data.props.speakers ?? defaultProps.speakers,
    }));

    const { elementRef, animationStyles, animationClassName } = useAnimation(animationProps);
    const nodeRef = useCallback((node: HTMLElement | null) => { if (node) connect(drag(node)); }, [connect, drag]);
    const handleCardClick = (e: React.MouseEvent, index: number) => { e.stopPropagation(); setProp((props: Record<string, unknown>) => { props.selectedItemIndex = index; }); };

    return (
        <section ref={(node) => { nodeRef(node); elementRef.current = node; }} className={animationClassName}
            style={{ backgroundColor, paddingTop: `${paddingTop}px`, paddingBottom: `${paddingBottom}px`, paddingLeft: '32px', paddingRight: '32px', ...animationStyles }}>
            <div style={{ maxWidth: `${containerWidth}px` }} className="mx-auto">
                <Element is={Container} id="speakers-header" backgroundColor="transparent" padding={0} flexDirection="column" alignItems="center" gap={12} canvas>
                    <Element is={Heading} id="speakers-title" text="Featured Speakers" level={2} textAlign="center" color="var(--section-text)" />
                    <Element is={Text} id="speakers-subtitle" text="Learn from industry experts and thought leaders" fontSize={18} textAlign="center" color="var(--section-text-muted)" />
                </Element>
                <Element is={Spacer} id="speakers-spacer" height={48} />
                <DynamicItemsGrid gap={cardGap}>
                    {speakers.map((speaker: Speaker, index: number) => (
                        <DynamicCard key={index} index={index} onClick={handleCardClick} backgroundColor={cardBgColor} padding={cardPadding} borderRadius={cardBorderRadius} border={cardBorder} boxShadow={cardShadow} gap={12} alignItems="center" flex="1" minWidth="240px" maxWidth="280px">
                            <img src={speaker.image} alt={speaker.name} style={{ width: `${imageSize}px`, height: `${imageSize}px`, borderRadius: '50%', objectFit: 'cover' }} />
                            <p style={{ fontSize: `${nameSize}px`, fontWeight: 'bold', textAlign: 'center', color: nameColor, margin: 0 }}>{speaker.name}</p>
                            <p style={{ fontSize: '14px', fontWeight: 500, textAlign: 'center', color: accentColor, margin: 0 }}>{speaker.role}</p>
                            <p style={{ fontSize: '12px', textAlign: 'center', color: 'var(--section-text-muted)', margin: 0 }}>"{speaker.topic}"</p>
                        </DynamicCard>
                    ))}
                </DynamicItemsGrid>
            </div>
        </section>
    );
};

SpeakersSection.craft = { displayName: "Speakers", props: defaultProps, related: { settings: createUniversalSettings(propMeta) } };
