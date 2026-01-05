"use client";

import React, { useCallback, useEffect } from "react";
import { useNode, Element } from "@craftjs/core";
import { Container } from "../../Container";
import { Heading } from "../../Heading";
import { Text } from "../../Text";
import { Spacer } from "../../Spacer";
import { createUniversalSettings, commonPropMeta, PropMetaMap, PROP_GROUPS, commonCardStyleMeta, defaultCardStyleProps } from "../../../editor/settings";
import { useAnimation, UseAnimationProps } from "../../../../hooks/useAnimation";

// Generate unique ID for new items
const generateId = () => Math.random().toString(36).substring(2, 10);

interface Ticket {
    id: string;
    name: string;
    price: string;
    features: string;
    buttonText: string;
    variant: "solid" | "outline";
    isPopular: boolean;
}

interface TicketsSectionProps {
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
    priceSize?: number;
    tickets?: Ticket[];
}

interface FullTicketsSectionProps extends TicketsSectionProps, UseAnimationProps { }

export const TicketCardItem = ({
    name, price, features, buttonText, variant, isPopular,
    cardBgColor, cardPadding, cardBorderRadius, cardBorder, cardShadow,
    accentColor, nameColor, nameSize, priceSize,
    ticketId
}: any) => {
    const { connectors: { connect, drag } } = useNode();
    const featureList = typeof features === 'string' ? features.split('\n').filter(Boolean) : (Array.isArray(features) ? features : []);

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
                maxWidth: '340px',
                display: 'flex',
                flexDirection: 'column',
                gap: '16px'
            }}
        >
            {isPopular && (
                <span style={{ backgroundColor: accentColor, color: '#fff', padding: '4px 12px', borderRadius: '4px', fontSize: '12px', fontWeight: 600, alignSelf: 'flex-start' }}>
                    Most Popular
                </span>
            )}
            <p style={{ fontSize: `${nameSize}px`, fontWeight: 'bold', textAlign: 'center', color: nameColor, margin: 0 }}>{name}</p>
            <p style={{ fontSize: `${priceSize}px`, fontWeight: 'bold', textAlign: 'center', color: accentColor, margin: 0 }}>{price}</p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {featureList.map((feature: string, fIndex: number) => (
                    <div key={fIndex} style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#22c55e" strokeWidth="2">
                            <polyline points="20 6 9 17 4 12" />
                        </svg>
                        <span style={{ fontSize: '14px', color: 'var(--section-text-muted)' }}>{feature}</span>
                    </div>
                ))}
            </div>

            <button
                style={{
                    marginTop: 'auto',
                    padding: '12px 24px',
                    borderRadius: '8px',
                    fontWeight: 600,
                    cursor: 'pointer',
                    width: '100%',
                    border: variant === 'outline' ? `2px solid ${accentColor}` : 'none',
                    backgroundColor: variant === 'solid' ? accentColor : 'transparent',
                    color: variant === 'solid' ? 'white' : accentColor
                }}
            >
                {buttonText}
            </button>

            <Element id={`ticket-canvas-${ticketId}`} is={Container} backgroundColor="transparent" padding={0} canvas />
        </div>
    );
};

TicketCardItem.craft = {
    displayName: "TicketCardItem",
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
    nameColor: { type: 'color', label: 'Name Color', group: PROP_GROUPS.TYPOGRAPHY },
    nameSize: { type: 'range', label: 'Name Size', group: PROP_GROUPS.TYPOGRAPHY, min: 14, max: 28, step: 1 },
    priceSize: { type: 'range', label: 'Price Size', group: PROP_GROUPS.TYPOGRAPHY, min: 24, max: 48, step: 2 },
    tickets: {
        type: 'array', label: 'Tickets', group: PROP_GROUPS.ITEMS,
        arrayItemSchema: {
            id: { type: 'hidden', label: 'ID' },
            name: { type: 'text', label: 'Ticket Name' },
            price: { type: 'text', label: 'Price' },
            features: { type: 'textarea', label: 'Features (one per line)' },
            buttonText: { type: 'text', label: 'Button Text' },
            variant: { type: 'select', label: 'Variant', options: [{ label: 'Solid', value: 'solid' }, { label: 'Outline', value: 'outline' }] },
            isPopular: { type: 'toggle', label: 'Is Popular' },
        },
        onAddItem: (item: Partial<Ticket>) => ({ ...item, id: generateId() }),
    },
    ...commonPropMeta.animationProps,
};

const defaultProps = {
    backgroundColor: "var(--section-bg-alt)",
    paddingTop: 80,
    paddingBottom: 80,
    containerWidth: 1024,
    ...defaultCardStyleProps,
    cardPadding: 24,
    accentColor: "#7c3aed",
    nameColor: "var(--section-text)",
    nameSize: 20,
    priceSize: 36,
    tickets: [
        { id: "t-1", name: "Early Bird", price: "$99", features: "Full day access\nLunch included\nEvent swag", buttonText: "Get Ticket", variant: "outline", isPopular: false },
        { id: "t-2", name: "Standard", price: "$149", features: "Full day access\nLunch included\nWorkshop access", buttonText: "Get Ticket", variant: "solid", isPopular: true },
        { id: "t-3", name: "VIP", price: "$299", features: "All workshops\nPremium lunch\nSpeaker dinner", buttonText: "Get Ticket", variant: "outline", isPopular: false }
    ],
};

export const TicketsSection = ({ ...animationProps }: Partial<FullTicketsSectionProps>) => {
    const {
        id: sectionId,
        connectors: { connect, drag },
        backgroundColor, paddingTop, paddingBottom, containerWidth,
        cardBgColor, cardPadding, cardBorderRadius, cardBorder, cardShadow, cardGap,
        accentColor, nameColor, nameSize, priceSize, tickets,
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
        priceSize: node.data.props.priceSize ?? defaultProps.priceSize,
        tickets: node.data.props.tickets ?? defaultProps.tickets,
    }));

    const { elementRef, animationStyles, animationClassName } = useAnimation(animationProps);
    const nodeRef = useCallback((node: HTMLElement | null) => { if (node) connect(drag(node)); }, [connect, drag]);

    // Ensure all tickets have IDs
    useEffect(() => {
        const needsIds = tickets.some((t: Ticket) => !t.id);
        if (needsIds) {
            setProp((props: Record<string, unknown>) => {
                props.tickets = (props.tickets as Ticket[]).map(t => t.id ? t : { ...t, id: generateId() });
            });
        }
    }, [tickets, setProp]);

    return (
        <section ref={(node) => { nodeRef(node); elementRef.current = node; }} className={animationClassName}
            style={{ backgroundColor, paddingTop: `${paddingTop}px`, paddingBottom: `${paddingBottom}px`, paddingLeft: '32px', paddingRight: '32px', ...animationStyles }}>
            <div style={{ maxWidth: `${containerWidth}px` }} className="mx-auto">
                <Element is={Container} id={`tickets-header-${sectionId}`} backgroundColor="transparent" padding={0} flexDirection="column" alignItems="center" gap={12} canvas>
                    <Element is={Heading} id={`tickets-title-${sectionId}`} text="Get Your Tickets" level={2} textAlign="center" color="var(--section-text)" />
                    <Element is={Text} id={`tickets-subtitle-${sectionId}`} text="Secure your spot at the event of the year" fontSize={18} textAlign="center" color="var(--section-text-muted)" />
                </Element>

                <Element is={Spacer} id={`tickets-spacer-${sectionId}`} height={48} />

                <div style={{ display: 'flex', flexDirection: 'row', justifyContent: 'center', flexWrap: 'wrap', gap: `${cardGap}px` }}>
                    {tickets.map((ticket: Ticket) => (
                        <Element
                            key={ticket.id}
                            id={`tickets-card-${ticket.id}`}
                            is={TicketCardItem}
                            name={ticket.name}
                            price={ticket.price}
                            features={ticket.features}
                            buttonText={ticket.buttonText}
                            variant={ticket.variant}
                            isPopular={ticket.isPopular}
                            ticketId={ticket.id}
                            cardBgColor={cardBgColor}
                            cardPadding={cardPadding}
                            cardBorderRadius={cardBorderRadius}
                            cardBorder={cardBorder}
                            cardShadow={cardShadow}
                            accentColor={accentColor}
                            nameColor={nameColor}
                            nameSize={nameSize}
                            priceSize={priceSize}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

TicketsSection.craft = { displayName: "Tickets", props: defaultProps, related: { settings: createUniversalSettings(propMeta) } };
