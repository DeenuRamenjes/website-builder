"use client";

import React, { useCallback } from "react";
import { useNode, Element } from "@craftjs/core";
import { Container } from "../../Container";
import { Heading } from "../../Heading";
import { Text } from "../../Text";
import { Button } from "../../Button";
import { Image } from "../../Image";
import { Icon } from "../../Icon";
import { Spacer } from "../../Spacer";
import { DynamicItemsGrid } from "../../DynamicCard";

import { createUniversalSettings, commonPropMeta, PropMetaMap, PROP_GROUPS } from "../../../editor/settings";
import { useAnimation, UseAnimationProps } from "../../../../hooks/useAnimation";

interface VenueAmenity { icon: string; text: string; }

interface VenueSectionProps {
    backgroundColor?: string;
    paddingTop?: number;
    paddingBottom?: number;
    containerWidth?: number;
    accentColor?: string;
    amenityGap?: number;
    amenityTextColor?: string;
    amenityTextSize?: number;
    amenities?: VenueAmenity[];
}

interface FullVenueSectionProps extends VenueSectionProps, UseAnimationProps { }

const propMeta: PropMetaMap = {
    backgroundColor: { type: 'color', label: 'Background Color', group: PROP_GROUPS.COLORS },
    paddingTop: { type: 'range', label: 'Padding Top', group: PROP_GROUPS.LAYOUT, min: 0, max: 200, step: 4 },
    paddingBottom: { type: 'range', label: 'Padding Bottom', group: PROP_GROUPS.LAYOUT, min: 0, max: 200, step: 4 },
    containerWidth: { type: 'range', label: 'Container Width', group: PROP_GROUPS.LAYOUT, min: 800, max: 1400, step: 10 },
    accentColor: { type: 'color', label: 'Accent Color', group: PROP_GROUPS.COLORS },
    amenityGap: { type: 'range', label: 'Amenity Gap', group: PROP_GROUPS.LAYOUT, min: 8, max: 24, step: 2 },
    amenityTextColor: { type: 'color', label: 'Amenity Text Color', group: PROP_GROUPS.TYPOGRAPHY },
    amenityTextSize: { type: 'range', label: 'Amenity Text Size', group: PROP_GROUPS.TYPOGRAPHY, min: 12, max: 18, step: 1 },
    amenities: {
        type: 'array', label: 'Amenities', group: PROP_GROUPS.ITEMS,
        arrayItemSchema: {
            icon: { type: 'text', label: 'Icon Name (e.g. MapPin, Car, Train)' },
            text: { type: 'text', label: 'Description' },
        }
    },
    ...commonPropMeta.animationProps,
};

const defaultProps = {
    backgroundColor: "var(--section-bg)",
    paddingTop: 80,
    paddingBottom: 80,
    containerWidth: 1152,
    accentColor: "#7c3aed",
    amenityGap: 12,
    amenityTextColor: "var(--section-text)",
    amenityTextSize: 14,
    amenities: [
        { icon: "MapPin", text: "123 Convention Blvd, Tech City, TC 12345" },
        { icon: "Car", text: "Free parking available" },
        { icon: "Train", text: "5 min walk from Central Station" }
    ],
};

export const VenueSection = ({ ...animationProps }: Partial<FullVenueSectionProps>) => {
    const {
        connectors: { connect, drag },
        backgroundColor, paddingTop, paddingBottom, containerWidth,
        accentColor, amenityGap, amenityTextColor, amenityTextSize, amenities,
        actions: { setProp },
    } = useNode((node) => ({
        backgroundColor: node.data.props.backgroundColor ?? defaultProps.backgroundColor,
        paddingTop: node.data.props.paddingTop ?? defaultProps.paddingTop,
        paddingBottom: node.data.props.paddingBottom ?? defaultProps.paddingBottom,
        containerWidth: node.data.props.containerWidth ?? defaultProps.containerWidth,
        accentColor: node.data.props.accentColor ?? defaultProps.accentColor,
        amenityGap: node.data.props.amenityGap ?? defaultProps.amenityGap,
        amenityTextColor: node.data.props.amenityTextColor ?? defaultProps.amenityTextColor,
        amenityTextSize: node.data.props.amenityTextSize ?? defaultProps.amenityTextSize,
        amenities: node.data.props.amenities ?? defaultProps.amenities,
    }));

    const { elementRef, animationStyles, animationClassName } = useAnimation(animationProps);
    const nodeRef = useCallback((node: HTMLElement | null) => { if (node) connect(drag(node)); }, [connect, drag]);
    const handleClick = (index: number) => { setProp((props: Record<string, unknown>) => { props.selectedItemIndex = index; }); };

    const renderIcon = (iconName: string) => {
        return <Icon name={iconName} size={20} color={accentColor} />;
    };

    return (
        <section ref={(node) => { nodeRef(node); elementRef.current = node; }} className={animationClassName}
            style={{ backgroundColor, paddingTop: `${paddingTop}px`, paddingBottom: `${paddingBottom}px`, paddingLeft: '32px', paddingRight: '32px', ...animationStyles }}>
            <div style={{ maxWidth: `${containerWidth}px` }} className="mx-auto">
                <Element is={Container} id="venue-wrapper" backgroundColor="transparent" padding={0} flexDirection="row" gap={48} alignItems="center" canvas>
                    <Element is={Container} id="venue-content" backgroundColor="transparent" padding={0} flexDirection="column" gap={16} canvas>
                        <Element is={Text} id="venue-label" text="VENUE" color={accentColor} fontSize={14} fontWeight="bold" />
                        <Element is={Heading} id="venue-title" text="Grand Convention Center" level={2} color="var(--section-text)" />
                        <Element is={Text} id="venue-desc" text="Join us at the state-of-the-art Grand Convention Center, featuring modern amenities, ample parking, and easy access from downtown." fontSize={16} color="var(--section-text-muted)" />
                        <Element is={Spacer} id="venue-spacer" height={16} />
                        <DynamicItemsGrid gap={amenityGap}>
                            {amenities.map((amenity: VenueAmenity, index: number) => (
                                <div key={index} onClick={() => handleClick(index)} style={{ width: '100%', display: 'flex', gap: '12px', alignItems: 'center', cursor: 'pointer' }}>
                                    {renderIcon(amenity.icon)}
                                    <span style={{ fontSize: `${amenityTextSize}px`, color: amenityTextColor }}>{amenity.text}</span>
                                </div>
                            ))}
                        </DynamicItemsGrid>
                        <Element is={Spacer} id="venue-spacer-2" height={8} />
                        <Element is={Button} id="venue-btn" text="Get Directions" size="lg" />
                    </Element>
                    <Element is={Container} id="venue-image-wrapper" backgroundColor="var(--section-card-bg)" padding={0} borderRadius={16} flexDirection="column" alignItems="center" justifyContent="center" canvas>
                        <Element is={Image} id="venue-image" src="https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=600" width="400px" height="300px" borderRadius={16} />
                    </Element>
                </Element>
            </div>
        </section>
    );
};

VenueSection.craft = { displayName: "Venue", props: defaultProps, related: { settings: createUniversalSettings(propMeta) } };
