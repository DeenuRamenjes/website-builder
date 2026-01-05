"use client";

import React, { useCallback, useEffect } from "react";
import { useNode, Element } from "@craftjs/core";
import { Container } from "../../Container";
import { Heading } from "../../Heading";
import { Text } from "../../Text";
import { Button } from "../../Button";
import { Badge } from "../../Badge";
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

interface PricingPlan {
    id: string;
    tier: string;
    price: string;
    description: string;
    features: string;
    buttonText: string;
    variant: "solid" | "outline";
    isPopular?: boolean;
}

interface PricingSectionProps {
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
    tierColor?: string;
    priceColor?: string;
    priceSize?: number;
    descriptionColor?: string;
    featureColor?: string;
    plans?: PricingPlan[];
}

interface FullPricingSectionProps extends PricingSectionProps, UseAnimationProps { }

// Internal Card Component to handle props reactivity within Craft.js
export const PricingCardItem = ({
    tier, price, description, features, buttonText, variant, isPopular,
    cardBgColor, cardPadding, cardBorderRadius, cardBorder, cardShadow,
    accentColor, tierColor, priceColor, priceSize, descriptionColor, featureColor,
    planId
}: any) => {
    const { connectors: { connect, drag } } = useNode();

    return (
        <div
            ref={(ref) => { if (ref) connect(drag(ref)); }}
            style={{
                backgroundColor: cardBgColor,
                padding: `${cardPadding}px`,
                borderRadius: `${cardBorderRadius}px`,
                border: isPopular ? `2px solid ${accentColor}` : cardBorder,
                boxShadow: cardShadow,
                flex: '1',
                minWidth: '280px',
                maxWidth: '350px',
                display: 'flex',
                flexDirection: 'column',
                gap: '16px'
            }}
        >
            {/* Header with tier and popular badge */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ color: tierColor, fontSize: '14px', fontWeight: 'bold' }}>{tier}</div>
                {isPopular && (
                    <div style={{ backgroundColor: `${accentColor}20`, color: accentColor, padding: '4px 8px', borderRadius: '4px', fontSize: '12px', fontWeight: 'bold' }}>
                        Most Popular
                    </div>
                )}
            </div>

            {/* Price */}
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '4px' }}>
                <div style={{ fontSize: `${priceSize}px`, fontWeight: 'bold', color: priceColor }}>{price}</div>
                <div style={{ fontSize: '14px', color: descriptionColor }}>/mo</div>
            </div>

            {/* Description */}
            <div style={{ fontSize: '14px', color: descriptionColor }}>{description}</div>

            {/* Features list */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {features?.split('\n').filter(Boolean).map((feature: string, fIndex: number) => (
                    <div key={fIndex} style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={accentColor} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <polyline points="20 6 9 17 4 12" />
                        </svg>
                        <div style={{ fontSize: '14px', color: featureColor }}>{feature}</div>
                    </div>
                ))}
            </div>

            {/* CTA Button */}
            <button
                style={{
                    marginTop: 'auto',
                    padding: '12px 24px',
                    borderRadius: '8px',
                    fontWeight: 'bold',
                    width: '100%',
                    transition: 'all 0.2s',
                    border: variant === 'outline' ? `2px solid ${accentColor}` : 'none',
                    backgroundColor: variant === 'solid' ? accentColor : 'transparent',
                    color: variant === 'solid' ? 'white' : accentColor,
                    cursor: 'pointer'
                }}
            >
                {buttonText}
            </button>

            {/* Canvas drop zone inside the card */}
            <Element id={`plan-canvas-${planId}`} is={Container} backgroundColor="transparent" padding={0} canvas />
        </div>
    );
};

PricingCardItem.craft = {
    displayName: "PricingCardItem",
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
    tierColor: { type: 'color', label: 'Tier Color', group: PROP_GROUPS.TYPOGRAPHY },
    priceColor: { type: 'color', label: 'Price Color', group: PROP_GROUPS.TYPOGRAPHY },
    priceSize: { type: 'range', label: 'Price Size', group: PROP_GROUPS.TYPOGRAPHY, min: 24, max: 48, step: 2 },
    descriptionColor: { type: 'color', label: 'Description Color', group: PROP_GROUPS.TYPOGRAPHY },
    featureColor: { type: 'color', label: 'Feature Color', group: PROP_GROUPS.TYPOGRAPHY },
    plans: {
        type: 'array',
        label: 'Pricing Plans',
        group: PROP_GROUPS.ITEMS,
        arrayItemSchema: {
            id: { type: 'hidden', label: 'ID' },
            tier: { type: 'text', label: 'Tier Name' },
            price: { type: 'text', label: 'Price' },
            description: { type: 'text', label: 'Description' },
            features: { type: 'textarea', label: 'Features (one per line)' },
            buttonText: { type: 'text', label: 'Button Text' },
            variant: { type: 'select', label: 'Button Variant', options: [{ label: 'Solid', value: 'solid' }, { label: 'Outline', value: 'outline' }] },
            isPopular: { type: 'toggle', label: 'Most Popular Tag' },
        },
        onAddItem: (item: Partial<PricingPlan>) => ({ ...item, id: generateId() }),
    },
    ...commonPropMeta.animationProps,
};

const defaultPlans: PricingPlan[] = [
    { id: "plan_basic", tier: "Basic", price: "$19", description: "Perfect for starters", features: "Up to 5 Projects\nBasic Analytics\nEmail Support", buttonText: "Get Started", variant: "outline" },
    { id: "plan_pro", tier: "Pro", price: "$49", description: "For growing businesses", features: "Unlimited Projects\nAdvanced Analytics\nPriority Support\nCustom Domains", buttonText: "Go Pro", variant: "solid", isPopular: true },
    { id: "plan_enterprise", tier: "Enterprise", price: "$99", description: "For large organizations", features: "Everything in Pro\n24/7 Priority Support\nCustom SLAs\nDedicated Account Manager", buttonText: "Contact Sales", variant: "outline" }
];

const defaultProps = {
    backgroundColor: "var(--section-bg)",
    paddingTop: 80,
    paddingBottom: 80,
    containerWidth: 1152,
    ...defaultCardStyleProps,
    accentColor: "#7c3aed",
    tierColor: "#7c3aed",
    priceColor: "var(--section-text)",
    priceSize: 32,
    descriptionColor: "var(--section-text-muted)",
    featureColor: "var(--section-text)",
    plans: defaultPlans,
};

export const PricingSection = ({
    ...animationProps
}: Partial<FullPricingSectionProps>) => {
    const {
        connectors: { connect, drag },
        backgroundColor, paddingTop, paddingBottom, containerWidth,
        cardBgColor, cardPadding, cardBorderRadius, cardBorder, cardShadow, cardGap,
        accentColor, tierColor, priceColor, priceSize, descriptionColor, featureColor,
        plans,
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
        tierColor: node.data.props.tierColor ?? defaultProps.tierColor,
        priceColor: node.data.props.priceColor ?? defaultProps.priceColor,
        priceSize: node.data.props.priceSize ?? defaultProps.priceSize,
        descriptionColor: node.data.props.descriptionColor ?? defaultProps.descriptionColor,
        featureColor: node.data.props.featureColor ?? defaultProps.featureColor,
        plans: node.data.props.plans ?? defaultProps.plans,
    }));

    const { elementRef, animationStyles, animationClassName } = useAnimation(animationProps);
    const nodeRef = useCallback((node: HTMLElement | null) => { if (node) connect(drag(node)); }, [connect, drag]);

    // Ensure all plans have IDs
    useEffect(() => {
        const needsIds = plans.some((p: PricingPlan) => !p.id);
        if (needsIds) {
            setProp((props: Record<string, unknown>) => {
                const updatedPlans = (props.plans as PricingPlan[]).map(p => p.id ? p : { ...p, id: generateId() });
                props.plans = updatedPlans;
            });
        }
    }, [plans, setProp]);

    return (
        <section
            ref={(node) => { nodeRef(node); elementRef.current = node; }}
            className={animationClassName}
            style={{ backgroundColor, paddingTop: `${paddingTop}px`, paddingBottom: `${paddingBottom}px`, paddingLeft: '32px', paddingRight: '32px', ...animationStyles }}
        >
            <div style={{ maxWidth: `${containerWidth}px` }} className="mx-auto">
                <Element is={Container} id="pricing-header" backgroundColor="transparent" padding={0} flexDirection="column" alignItems="center" gap={12} canvas>
                    <Element is={Heading} id="pricing-title" text="Simple, Transparent Pricing" level={2} textAlign="center" color="var(--section-text)" />
                    <Element is={Text} id="pricing-subtitle" text="Choose the plan that's right for your business" fontSize={18} textAlign="center" color="var(--section-text-muted)" />
                </Element>

                <Element is={Spacer} id="pricing-spacer" height={48} />

                <div
                    style={{
                        display: 'flex',
                        flexDirection: 'row',
                        justifyContent: 'center',
                        flexWrap: 'wrap',
                        gap: `${cardGap}px`
                    }}
                >
                    {plans.map((plan: PricingPlan) => (
                        <Element
                            key={plan.id}
                            id={`pricing-card-${plan.id}`}
                            is={PricingCardItem}
                            tier={plan.tier}
                            price={plan.price}
                            description={plan.description}
                            features={plan.features}
                            buttonText={plan.buttonText}
                            variant={plan.variant}
                            isPopular={plan.isPopular}
                            planId={plan.id}
                            cardBgColor={cardBgColor}
                            cardPadding={cardPadding}
                            cardBorderRadius={cardBorderRadius}
                            cardBorder={cardBorder}
                            cardShadow={cardShadow}
                            accentColor={accentColor}
                            tierColor={tierColor}
                            priceColor={priceColor}
                            priceSize={priceSize}
                            descriptionColor={descriptionColor}
                            featureColor={featureColor}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

PricingSection.craft = {
    displayName: "Pricing Section",
    props: defaultProps,
    related: { settings: createUniversalSettings(propMeta) },
};
