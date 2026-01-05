"use client";

import React, { useCallback, useEffect } from "react";
import { useNode, Element } from "@craftjs/core";
import { Container } from "../../Container";
import { Heading } from "../../Heading";
import { Text } from "../../Text";
import { Icon } from "../../Icon";
import { Spacer } from "../../Spacer";
import {
    createUniversalSettings,
    commonPropMeta,
    PropMetaMap,
    PROP_GROUPS,
    commonCardStyleMeta,
    defaultCardStyleProps,
} from "../../../editor/settings";
import { useAnimation, UseAnimationProps } from "../../../../hooks/useAnimation";

// Generate unique ID for new items
const generateId = () => Math.random().toString(36).substring(2, 10);

interface FeatureItem {
    id: string;
    title: string;
    description: string;
    iconName: string;
}

interface FeaturesSectionProps {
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
    descriptionColor?: string;
    descriptionSize?: number;
    features?: FeatureItem[];
}

interface FullFeaturesSectionProps extends FeaturesSectionProps, UseAnimationProps { }

/**
 * Internal component for rendering each feature card
 */
export const FeatureCardItem = ({
    title, description, iconName,
    cardBgColor, cardPadding, cardBorderRadius, cardBorder, cardShadow,
    accentColor, titleColor, titleSize, descriptionColor, descriptionSize,
    featureId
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
                display: 'flex',
                flexDirection: 'column',
                gap: '12px',
                cursor: 'pointer'
            }}
        >
            <Icon name={iconName} size={32} color={accentColor} />
            <div style={{ fontSize: `${titleSize}px`, fontWeight: 'bold', color: titleColor }}>{title}</div>
            <div style={{ fontSize: `${descriptionSize}px`, color: descriptionColor, lineHeight: 1.5 }}>{description}</div>

            <Element id={`feature-canvas-${featureId}`} is={Container} backgroundColor="transparent" padding={0} canvas />
        </div>
    );
};

FeatureCardItem.craft = {
    displayName: "FeatureCardItem",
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
    accentColor: { type: 'color', label: 'Accent Color', group: PROP_GROUPS.COLORS },
    titleColor: { type: 'color', label: 'Title Color', group: PROP_GROUPS.TYPOGRAPHY },
    titleSize: { type: 'range', label: 'Title Size', group: PROP_GROUPS.TYPOGRAPHY, min: 14, max: 28, step: 1 },
    descriptionColor: { type: 'color', label: 'Description Color', group: PROP_GROUPS.TYPOGRAPHY },
    descriptionSize: { type: 'range', label: 'Description Size', group: PROP_GROUPS.TYPOGRAPHY, min: 12, max: 18, step: 1 },
    features: {
        type: 'array', label: 'Features List', group: PROP_GROUPS.ITEMS,
        arrayItemSchema: {
            id: { type: 'hidden', label: 'ID' },
            title: { type: 'text', label: 'Title' },
            description: { type: 'textarea', label: 'Description' },
            iconName: { type: 'text', label: 'Icon Name' },
        },
        onAddItem: (item: Partial<FeatureItem>) => ({ ...item, id: generateId() }),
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
    cardBorderRadius: 12,
    accentColor: "#7c3aed",
    titleColor: "var(--section-text)",
    titleSize: 20,
    descriptionColor: "var(--section-text-muted)",
    descriptionSize: 14,
    features: [
        { id: "feat-1", title: "Easy to Use", description: "Drag and drop components to build your page in minutes.", iconName: "Zap" },
        { id: "feat-2", title: "Customizable", description: "Adjust colors, fonts, and spacing to match your brand.", iconName: "Palette" },
        { id: "feat-3", title: "Responsive", description: "Your website looks great on all devices automatically.", iconName: "Smartphone" }
    ],
};

export const FeaturesSection = ({
    ...animationProps
}: Partial<FullFeaturesSectionProps>) => {
    const {
        id: sectionId,
        connectors: { connect, drag },
        backgroundColor, paddingTop, paddingBottom, containerWidth,
        cardBgColor, cardPadding, cardBorderRadius, cardBorder, cardShadow, cardGap,
        accentColor, titleColor, titleSize, descriptionColor, descriptionSize,
        features,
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
        descriptionColor: node.data.props.descriptionColor ?? defaultProps.descriptionColor,
        descriptionSize: node.data.props.descriptionSize ?? defaultProps.descriptionSize,
        features: node.data.props.features ?? defaultProps.features,
    }));

    const { elementRef, animationStyles, animationClassName } = useAnimation(animationProps);
    const nodeRef = useCallback((node: HTMLElement | null) => { if (node) connect(drag(node)); }, [connect, drag]);

    // Ensure all features have IDs
    useEffect(() => {
        const needsIds = features.some((f: FeatureItem) => !f.id);
        if (needsIds) {
            setProp((props: Record<string, unknown>) => {
                props.features = (props.features as FeatureItem[]).map(f => f.id ? f : { ...f, id: generateId() });
            });
        }
    }, [features, setProp]);

    return (
        <section
            ref={(node) => { nodeRef(node); elementRef.current = node; }}
            className={animationClassName}
            style={{ backgroundColor, paddingTop: `${paddingTop}px`, paddingBottom: `${paddingBottom}px`, paddingLeft: '32px', paddingRight: '32px', ...animationStyles }}
        >
            <div style={{ maxWidth: `${containerWidth}px` }} className="mx-auto">
                <Element id={`features-header-${sectionId}`} is={Container} backgroundColor="transparent" padding={0} flexDirection="column" alignItems="center" gap={12} canvas>
                    <Element is={Heading} id={`features-title-${sectionId}`} text="Features" level={2} textAlign="center" color="var(--section-text)" />
                </Element>

                <Spacer height={48} />

                <div
                    style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        gap: `${cardGap}px`,
                        justifyContent: 'center'
                    }}
                >
                    {features.map((feature: FeatureItem) => (
                        <Element
                            key={feature.id}
                            id={`feature-card-${feature.id}`}
                            is={FeatureCardItem}
                            title={feature.title}
                            description={feature.description}
                            iconName={feature.iconName}
                            cardBgColor={cardBgColor}
                            cardPadding={cardPadding}
                            cardBorderRadius={cardBorderRadius}
                            cardBorder={cardBorder}
                            cardShadow={cardShadow}
                            accentColor={accentColor}
                            titleColor={titleColor}
                            titleSize={titleSize}
                            descriptionColor={descriptionColor}
                            descriptionSize={descriptionSize}
                            featureId={feature.id}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

FeaturesSection.craft = {
    displayName: "Features Section",
    props: defaultProps,
    related: { settings: createUniversalSettings(propMeta) },
};
