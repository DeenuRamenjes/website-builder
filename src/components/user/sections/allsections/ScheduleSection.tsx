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

interface ScheduleEvent { time: string; duration: string; title: string; speaker?: string; type?: string; }

interface ScheduleSectionProps {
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
    events?: ScheduleEvent[];
}

interface FullScheduleSectionProps extends ScheduleSectionProps, UseAnimationProps { }

const propMeta: PropMetaMap = {
    backgroundColor: { type: 'color', label: 'Background Color', group: PROP_GROUPS.COLORS },
    paddingTop: { type: 'range', label: 'Padding Top', group: PROP_GROUPS.LAYOUT, min: 0, max: 200, step: 4 },
    paddingBottom: { type: 'range', label: 'Padding Bottom', group: PROP_GROUPS.LAYOUT, min: 0, max: 200, step: 4 },
    containerWidth: { type: 'range', label: 'Container Width', group: PROP_GROUPS.LAYOUT, min: 400, max: 1200, step: 10 },
    ...commonCardStyleMeta,
    accentColor: { type: 'color', label: 'Accent Color', group: PROP_GROUPS.COLORS },
    titleColor: { type: 'color', label: 'Title Color', group: PROP_GROUPS.TYPOGRAPHY },
    titleSize: { type: 'range', label: 'Title Size', group: PROP_GROUPS.TYPOGRAPHY, min: 12, max: 24, step: 1 },
    events: {
        type: 'array', label: 'Events', group: PROP_GROUPS.ITEMS,
        arrayItemSchema: {
            time: { type: 'text', label: 'Time' },
            duration: { type: 'text', label: 'Duration' },
            title: { type: 'text', label: 'Event Title' },
            speaker: { type: 'text', label: 'Speaker (Optional)' },
            type: { type: 'text', label: 'Event Type (Optional)' },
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
    cardPadding: 16,
    cardBorderRadius: 12,
    accentColor: "#7c3aed",
    titleColor: "var(--section-text)",
    titleSize: 16,
    events: [
        { time: "09:00", duration: "1h", title: "Registration & Coffee" },
        { time: "10:00", duration: "1h", title: "Opening Keynote", speaker: "John Smith, CEO" },
        { time: "11:00", duration: "45min", title: "The Future of AI", speaker: "Sarah Johnson" },
        { time: "12:00", duration: "1.5h", title: "Lunch Break & Networking" },
        { time: "13:30", duration: "2h", title: "Building Scalable Apps", speaker: "Mike Chen", type: "Workshop" }
    ],
};

export const ScheduleSection = ({ ...animationProps }: Partial<FullScheduleSectionProps>) => {
    const {
        connectors: { connect, drag },
        backgroundColor, paddingTop, paddingBottom, containerWidth,
        cardBgColor, cardPadding, cardBorderRadius, cardBorder, cardShadow, cardGap,
        accentColor, titleColor, titleSize, events,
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
        events: node.data.props.events ?? defaultProps.events,
    }));

    const { elementRef, animationStyles, animationClassName } = useAnimation(animationProps);
    const nodeRef = useCallback((node: HTMLElement | null) => { if (node) connect(drag(node)); }, [connect, drag]);
    const handleCardClick = (e: React.MouseEvent, index: number) => { e.stopPropagation(); setProp((props: Record<string, unknown>) => { props.selectedItemIndex = index; }); };

    return (
        <section ref={(node) => { nodeRef(node); elementRef.current = node; }} className={animationClassName}
            style={{ backgroundColor, paddingTop: `${paddingTop}px`, paddingBottom: `${paddingBottom}px`, paddingLeft: '32px', paddingRight: '32px', ...animationStyles }}>
            <div style={{ maxWidth: `${containerWidth}px` }} className="mx-auto">
                <Element is={Container} id="schedule-header" backgroundColor="transparent" padding={0} flexDirection="column" alignItems="center" gap={12} canvas>
                    <Element is={Heading} id="schedule-title" text="Event Schedule" level={2} textAlign="center" color="var(--section-text)" />
                    <Element is={Text} id="schedule-subtitle" text="Plan your day with our lineup of amazing sessions" fontSize={18} textAlign="center" color="var(--section-text-muted)" />
                </Element>
                <Element is={Spacer} id="schedule-spacer" height={48} />
                <DynamicItemsGrid gap={cardGap}>
                    {events.map((event: ScheduleEvent, index: number) => (
                        <DynamicCard key={index} index={index} onClick={handleCardClick} backgroundColor={cardBgColor} padding={cardPadding} borderRadius={cardBorderRadius} border={cardBorder} boxShadow={cardShadow} gap={24} flexDirection="row" alignItems="center" minWidth="100%">
                            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2px', minWidth: '60px' }}>
                                <span style={{ fontSize: '18px', fontWeight: 'bold', color: accentColor }}>{event.time}</span>
                                <span style={{ fontSize: '12px', color: 'var(--section-text-muted)' }}>{event.duration}</span>
                            </div>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                                {event.type && <span style={{ backgroundColor: `${accentColor}20`, color: accentColor, padding: '2px 8px', borderRadius: '4px', fontSize: '11px', fontWeight: 500, width: 'fit-content' }}>{event.type}</span>}
                                <span style={{ fontSize: `${titleSize}px`, fontWeight: 'bold', color: titleColor }}>{event.title}</span>
                                {event.speaker && <span style={{ fontSize: '14px', color: 'var(--section-text-muted)' }}>{event.speaker}</span>}
                            </div>
                        </DynamicCard>
                    ))}
                </DynamicItemsGrid>
            </div>
        </section>
    );
};

ScheduleSection.craft = { displayName: "Schedule", props: defaultProps, related: { settings: createUniversalSettings(propMeta) } };
