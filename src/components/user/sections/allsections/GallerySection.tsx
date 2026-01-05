"use client";

import React, { useCallback } from "react";
import { useNode, Element } from "@craftjs/core";
import { Container } from "../../Container";
import { Heading } from "../../Heading";
import { Image } from "../../Image";
import { createUniversalSettings, PropMetaMap, PROP_GROUPS } from "../../../editor/settings";

interface GallerySectionProps {
    backgroundColor?: string;
}

const propMeta: PropMetaMap = {
    backgroundColor: { type: 'color', label: 'Background Color', group: PROP_GROUPS.COLORS },
};

export const GallerySection = ({
    backgroundColor = "var(--section-bg)",
}: GallerySectionProps) => {
    const {
        connectors: { connect, drag },
    } = useNode();

    const ref = useCallback(
        (node: HTMLDivElement | null) => {
            if (node) {
                connect(drag(node));
            }
        },
        [connect, drag]
    );

    return (
        <div ref={ref} className="craft-node">
            <Element
                id="gallery-container"
                is={Container}
                backgroundColor={backgroundColor}
                padding={60}
                minHeight={300}
                flexDirection="column"
                alignItems="center"
                gap={30}
                canvas
            >
                <Element is={Heading} id="gallery-title" text="Our Work" level={2} textAlign="center" color="var(--section-text)" />
                <Element id="gallery-images" is={Container} flexDirection="row" gap={16} backgroundColor="transparent" padding={0} canvas>
                    <Element is={Image} id="gallery-img-1" src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400" height="200px" width="300px" borderRadius={12} />
                    <Element is={Image} id="gallery-img-2" src="https://images.unsplash.com/photo-1614850523459-c2f4c699c52e?w=400" height="200px" width="300px" borderRadius={12} />
                    <Element is={Image} id="gallery-img-3" src="https://images.unsplash.com/photo-1579546929518-9e396f3cc809?w=400" height="200px" width="300px" borderRadius={12} />
                </Element>
            </Element>
        </div>
    );
};

GallerySection.craft = {
    displayName: "Gallery Section",
    props: {
        backgroundColor: "var(--section-bg)",
    },
    related: {
        settings: createUniversalSettings(propMeta),
    },
};
