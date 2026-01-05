"use client";

import React, { useCallback } from "react";
import { useNode, Element } from "@craftjs/core";
import { Container } from "../../Container";
import { Heading } from "../../Heading";
import { DynamicItemsGrid } from "../../DynamicCard";
import { createUniversalSettings, commonPropMeta, PropMetaMap, PROP_GROUPS } from "../../../editor/settings";
import { useAnimation, UseAnimationProps } from "../../../../hooks/useAnimation";

interface GalleryItem { src: string; alt?: string; }

interface GallerySectionProps {
    backgroundColor?: string;
    paddingTop?: number;
    paddingBottom?: number;
    containerWidth?: number;
    imageGap?: number;
    imageBorderRadius?: number;
    imageHeight?: number;
    images?: GalleryItem[];
}

interface FullGallerySectionProps extends GallerySectionProps, UseAnimationProps { }

const propMeta: PropMetaMap = {
    backgroundColor: { type: 'color', label: 'Background Color', group: PROP_GROUPS.COLORS },
    paddingTop: { type: 'range', label: 'Padding Top', group: PROP_GROUPS.LAYOUT, min: 0, max: 200, step: 4 },
    paddingBottom: { type: 'range', label: 'Padding Bottom', group: PROP_GROUPS.LAYOUT, min: 0, max: 200, step: 4 },
    containerWidth: { type: 'range', label: 'Container Width', group: PROP_GROUPS.LAYOUT, min: 800, max: 1600, step: 10 },
    imageGap: { type: 'range', label: 'Image Gap', group: PROP_GROUPS.LAYOUT, min: 8, max: 48, step: 4 },
    imageBorderRadius: { type: 'range', label: 'Image Border Radius', group: PROP_GROUPS.LAYOUT, min: 0, max: 32, step: 2 },
    imageHeight: { type: 'range', label: 'Image Height', group: PROP_GROUPS.LAYOUT, min: 100, max: 400, step: 20 },
    images: {
        type: 'array', label: 'Gallery Images', group: PROP_GROUPS.ITEMS,
        arrayItemSchema: {
            src: { type: 'image', label: 'Image Source' },
            alt: { type: 'text', label: 'Alt Text' },
        }
    },
    ...commonPropMeta.animationProps,
};

const defaultProps = {
    backgroundColor: "var(--section-bg)",
    paddingTop: 80,
    paddingBottom: 80,
    containerWidth: 1152,
    imageGap: 16,
    imageBorderRadius: 12,
    imageHeight: 200,
    images: [
        { src: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800", alt: "Gallery Image 1" },
        { src: "https://images.unsplash.com/photo-1614850523459-c2f4c699c52e?w=800", alt: "Gallery Image 2" },
        { src: "https://images.unsplash.com/photo-1579546929518-9e396f3cc809?w=800", alt: "Gallery Image 3" },
    ],
};

export const GallerySection = ({ ...animationProps }: Partial<FullGallerySectionProps>) => {
    const {
        connectors: { connect, drag },
        backgroundColor, paddingTop, paddingBottom, containerWidth, imageGap, imageBorderRadius, imageHeight, images,
        actions: { setProp },
    } = useNode((node) => ({
        backgroundColor: node.data.props.backgroundColor ?? defaultProps.backgroundColor,
        paddingTop: node.data.props.paddingTop ?? defaultProps.paddingTop,
        paddingBottom: node.data.props.paddingBottom ?? defaultProps.paddingBottom,
        containerWidth: node.data.props.containerWidth ?? defaultProps.containerWidth,
        imageGap: node.data.props.imageGap ?? defaultProps.imageGap,
        imageBorderRadius: node.data.props.imageBorderRadius ?? defaultProps.imageBorderRadius,
        imageHeight: node.data.props.imageHeight ?? defaultProps.imageHeight,
        images: node.data.props.images ?? defaultProps.images,
    }));

    const { elementRef, animationStyles, animationClassName } = useAnimation(animationProps);
    const nodeRef = useCallback((node: HTMLElement | null) => { if (node) connect(drag(node)); }, [connect, drag]);
    const handleClick = (index: number) => { setProp((props: Record<string, unknown>) => { props.selectedItemIndex = index; }); };

    return (
        <section ref={(node) => { nodeRef(node); elementRef.current = node; }} className={animationClassName}
            style={{ backgroundColor, paddingTop: `${paddingTop}px`, paddingBottom: `${paddingBottom}px`, paddingLeft: '32px', paddingRight: '32px', ...animationStyles }}>
            <div style={{ maxWidth: `${containerWidth}px` }} className="mx-auto">
                <Element id="gallery-container" is={Container} backgroundColor="transparent" padding={0} flexDirection="column" alignItems="center" gap={30} canvas>
                    <Element is={Heading} id="gallery-title" text="Our Work" level={2} textAlign="center" color="var(--section-text)" />
                </Element>
                <DynamicItemsGrid gap={imageGap}>
                    {images.map((img: GalleryItem, index: number) => (
                        <img
                            key={index}
                            src={img.src}
                            alt={img.alt || `Gallery image ${index + 1}`}
                            onClick={() => handleClick(index)}
                            style={{ height: `${imageHeight}px`, width: 'calc(33.333% - 11px)', objectFit: 'cover', borderRadius: `${imageBorderRadius}px`, cursor: 'pointer' }}
                        />
                    ))}
                </DynamicItemsGrid>
            </div>
        </section>
    );
};

GallerySection.craft = { displayName: "Gallery Section", props: defaultProps, related: { settings: createUniversalSettings(propMeta) } };
