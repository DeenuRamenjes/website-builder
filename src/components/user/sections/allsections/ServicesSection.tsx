"use client";

import React, { useCallback, useEffect } from "react";
import { useNode, Element } from "@craftjs/core";
import { Container } from "../../Container";
import { Heading } from "../../Heading";
import { Text } from "../../Text";
import { Emoji } from "../../Emoji";
import { Spacer } from "../../Spacer";
import { DynamicItemsGrid } from "../../DynamicCard";
import { createUniversalSettings, commonPropMeta, PropMetaMap, PROP_GROUPS, commonCardStyleMeta, defaultCardStyleProps } from "../../../editor/settings";
import { useAnimation, UseAnimationProps } from "../../../../hooks/useAnimation";

// Generate unique ID for new items
const generateId = () => Math.random().toString(36).substring(2, 10);

interface ServiceItem {
    id: string;
    title: string;
    description: string;
    emoji: string;
}

interface ServicesSectionProps {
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
    emojiSize?: number;
    titleColor?: string;
    titleSize?: number;
    descriptionColor?: string;
    descriptionSize?: number;
    services?: ServiceItem[];
}

interface FullServicesSectionProps extends ServicesSectionProps, UseAnimationProps { }

export const ServiceCardItem = ({
    title, description, emoji,
    cardBgColor, cardPadding, cardBorderRadius, cardBorder, cardShadow,
    emojiSize, titleColor, titleSize, descriptionColor, descriptionSize,
    serviceId
}: any) => {
    const { connectors: { connect, drag } } = useNode();
    return (
        <div
            ref={(ref) => { if (ref) connect(drag(ref)); }}
            style={{
                backgroundColor: cardBgColor,
                padding: `${cardPadding}px`,
                borderRadius: `${cardBorderRadius}px`,
                border: cardBorder,
                boxShadow: cardShadow,
                flex: '1',
                minWidth: '280px',
                maxWidth: '350px',
                display: 'flex',
                flexDirection: 'column',
                gap: '12px',
                cursor: 'pointer'
            }}
        >
            <div style={{ fontSize: `${emojiSize}px` }}>{emoji}</div>
            <div style={{ fontSize: `${titleSize}px`, fontWeight: 'bold', color: titleColor }}>{title}</div>
            <div style={{ fontSize: `${descriptionSize}px`, color: descriptionColor, lineHeight: 1.5 }}>{description}</div>

            <Element id={`service-canvas-${serviceId}`} is={Container} backgroundColor="transparent" padding={0} canvas />
        </div>
    );
};

ServiceCardItem.craft = {
    displayName: "ServiceCardItem",
    props: {},
    rules: {
        canDrag: () => true,
    }
};

const propMeta: PropMetaMap = {
    backgroundColor: { type: 'color', label: 'Background Color', group: PROP_GROUPS.COLORS },
    paddingTop: { type: 'range', label: 'Padding Top', group: PROP_GROUPS.LAYOUT, min: 0, max: 200, step: 4 },
    paddingBottom: { type: 'range', label: 'Padding Bottom', group: PROP_GROUPS.LAYOUT, min: 0, max: 200, step: 4 },
    containerWidth: { type: 'range', label: 'Container Width', group: PROP_GROUPS.LAYOUT, min: 800, max: 1600, step: 10 },
    ...commonCardStyleMeta,
    emojiSize: { type: 'range', label: 'Emoji Size', group: PROP_GROUPS.TYPOGRAPHY, min: 24, max: 64, step: 4 },
    titleColor: { type: 'color', label: 'Title Color', group: PROP_GROUPS.TYPOGRAPHY },
    titleSize: { type: 'range', label: 'Title Size', group: PROP_GROUPS.TYPOGRAPHY, min: 14, max: 28, step: 1 },
    descriptionColor: { type: 'color', label: 'Description Color', group: PROP_GROUPS.TYPOGRAPHY },
    descriptionSize: { type: 'range', label: 'Description Size', group: PROP_GROUPS.TYPOGRAPHY, min: 12, max: 18, step: 1 },
    services: {
        type: 'array', label: 'Services List', group: PROP_GROUPS.ITEMS,
        arrayItemSchema: {
            id: { type: 'hidden', label: 'ID' },
            title: { type: 'text', label: 'Title' },
            description: { type: 'textarea', label: 'Description' },
            emoji: { type: 'text', label: 'Emoji Icon' },
        },
        onAddItem: (item: Partial<ServiceItem>) => ({ ...item, id: generateId() }),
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
    cardBorderRadius: 16,
    emojiSize: 40,
    titleColor: "var(--section-text)",
    titleSize: 18,
    descriptionColor: "var(--section-text-muted)",
    descriptionSize: 14,
    services: [
        { id: "srv-1", title: "Web Design", description: "Beautiful, modern designs that capture your brand essence", emoji: "🎨" },
        { id: "srv-2", title: "Development", description: "Clean, efficient code built with the latest technologies", emoji: "💻" },
        { id: "srv-3", title: "Mobile Apps", description: "Native and cross-platform mobile applications", emoji: "📱" },
        { id: "srv-4", title: "Marketing", description: "Digital marketing strategies that drive results", emoji: "🚀" },
        { id: "srv-5", title: "Branding", description: "Complete brand identity and guidelines", emoji: "🎯" },
        { id: "srv-6", title: "Optimization", description: "Performance and SEO optimization services", emoji: "⚡" }
    ],
};

export const ServicesSection = ({ ...animationProps }: Partial<FullServicesSectionProps>) => {
    const {
        connectors: { connect, drag },
        backgroundColor, paddingTop, paddingBottom, containerWidth,
        cardBgColor, cardPadding, cardBorderRadius, cardBorder, cardShadow, cardGap,
        emojiSize, titleColor, titleSize, descriptionColor, descriptionSize,
        services,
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
        emojiSize: node.data.props.emojiSize ?? defaultProps.emojiSize,
        titleColor: node.data.props.titleColor ?? defaultProps.titleColor,
        titleSize: node.data.props.titleSize ?? defaultProps.titleSize,
        descriptionColor: node.data.props.descriptionColor ?? defaultProps.descriptionColor,
        descriptionSize: node.data.props.descriptionSize ?? defaultProps.descriptionSize,
        services: node.data.props.services ?? defaultProps.services,
    }));

    const { elementRef, animationStyles, animationClassName } = useAnimation(animationProps);
    const nodeRef = useCallback((node: HTMLElement | null) => { if (node) connect(drag(node)); }, [connect, drag]);

    // Ensure all services have IDs
    useEffect(() => {
        const needsIds = services.some((s: ServiceItem) => !s.id);
        if (needsIds) {
            setProp((props: Record<string, unknown>) => {
                props.services = (props.services as ServiceItem[]).map(s => s.id ? s : { ...s, id: generateId() });
            });
        }
    }, [services, setProp]);

    return (
        <section ref={(node) => { nodeRef(node); elementRef.current = node; }} className={animationClassName}
            style={{ backgroundColor, paddingTop: `${paddingTop}px`, paddingBottom: `${paddingBottom}px`, paddingLeft: '32px', paddingRight: '32px', ...animationStyles }}>
            <div style={{ maxWidth: `${containerWidth}px` }} className="mx-auto">
                <Element is={Container} id="services-header" backgroundColor="transparent" padding={0} flexDirection="column" alignItems="center" gap={12} canvas>
                    <Element is={Heading} id="services-title" text="Our Services" level={2} textAlign="center" color="var(--section-text)" />
                    <Element is={Text} id="services-subtitle" text="What we offer to help your business grow" fontSize={18} textAlign="center" color="var(--section-text-muted)" />
                </Element>
                <Element is={Spacer} id="services-spacer" height={48} />
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: `${cardGap}px`, justifyContent: 'center' }}>
                    {services.map((service: ServiceItem) => (
                        <Element
                            key={service.id}
                            id={`services-card-${service.id}`}
                            is={ServiceCardItem}
                            title={service.title}
                            description={service.description}
                            emoji={service.emoji}
                            cardBgColor={cardBgColor}
                            cardPadding={cardPadding}
                            cardBorderRadius={cardBorderRadius}
                            cardBorder={cardBorder}
                            cardShadow={cardShadow}
                            emojiSize={emojiSize}
                            titleColor={titleColor}
                            titleSize={titleSize}
                            descriptionColor={descriptionColor}
                            descriptionSize={descriptionSize}
                            serviceId={service.id}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

ServicesSection.craft = { displayName: "Services", props: defaultProps, related: { settings: createUniversalSettings(propMeta) } };
