"use client";

import React, { useCallback } from "react";
import { useNode, Element } from "@craftjs/core";
import { Container } from "../../Container";
import { Heading } from "../../Heading";
import { Text } from "../../Text";
import { Button } from "../../Button";
import { Image } from "../../Image";
import { Emoji } from "../../Emoji";
import { createUniversalSettings, commonPropMeta, PropMetaMap, PROP_GROUPS } from "../../../editor/settings";
import { useAnimation, UseAnimationProps } from "../../../../hooks/useAnimation";

interface AboutSectionProps {
    backgroundColor?: string;
    paddingTop?: number;
    paddingBottom?: number;
    containerWidth?: number;
}

interface FullAboutSectionProps extends AboutSectionProps, UseAnimationProps { }

const propMeta: PropMetaMap = {
    backgroundColor: {
        type: 'color',
        label: 'Background Color',
        group: PROP_GROUPS.COLORS,
    },
    paddingTop: {
        type: 'range',
        label: 'Padding Top',
        group: PROP_GROUPS.LAYOUT,
        min: 0,
        max: 200,
        step: 4,
    },
    paddingBottom: {
        type: 'range',
        label: 'Padding Bottom',
        group: PROP_GROUPS.LAYOUT,
        min: 0,
        max: 200,
        step: 4,
    },
    containerWidth: {
        type: 'range',
        label: 'Container Width',
        group: PROP_GROUPS.LAYOUT,
        min: 800,
        max: 1600,
        step: 10,
    },
    ...commonPropMeta.animationProps,
};

export const AboutSection = ({
    backgroundColor = "var(--section-bg)",
    paddingTop = 80,
    paddingBottom = 80,
    containerWidth = 1152,
    ...animationProps
}: FullAboutSectionProps) => {
    const {
        connectors: { connect, drag },
    } = useNode();

    const { elementRef, animationStyles, animationClassName } = useAnimation(animationProps);

    const nodeRef = useCallback(
        (node: HTMLElement | null) => {
            if (node) {
                connect(drag(node));
            }
        },
        [connect, drag]
    );

    return (
        <section
            ref={(node) => {
                nodeRef(node);
                elementRef.current = node;
            }}
            className={animationClassName}
            style={{
                backgroundColor,
                paddingTop: `${paddingTop}px`,
                paddingBottom: `${paddingBottom}px`,
                paddingLeft: '32px',
                paddingRight: '32px',
                ...animationStyles
            }}
        >
            <div style={{ maxWidth: `${containerWidth}px` }} className="mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    {/* Left Side - Canvas for Image/Emoji (users can drop any component) */}
                    <Element
                        is={Container}
                        id="about-image-area"
                        backgroundColor="var(--section-card-bg)"
                        padding={32}
                        borderRadius={16}
                        minHeight={300}
                        flexDirection="column"
                        alignItems="center"
                        justifyContent="center"
                        canvas
                    >
                        {/* Default content - user can delete/replace with Image, Video, etc. */}
                        <Element is={Emoji} emoji="👋" size={96} />
                    </Element>

                    {/* Right Side - Content Canvas (users can add/rearrange any components) */}
                    <Element
                        is={Container}
                        id="about-content"
                        backgroundColor="transparent"
                        padding={0}
                        flexDirection="column"
                        gap={16}
                        minHeight={200}
                        canvas
                    >
                        {/* Each component is wrapped in Element - making it individually selectable */}
                        <Element is={Text} text="ABOUT US" color="#7c3aed" fontSize={14} fontWeight="bold" />
                        <Element is={Heading} text="We Build Digital Experiences That Matter" level={2} color="var(--section-text)" />
                        <Element is={Text} text="Founded in 2014, we've been helping businesses transform their digital presence. Our team of passionate designers and developers work together to create exceptional products that users love." color="var(--section-text-muted)" fontSize={16} />
                        <Element is={Text} text="We believe in the power of good design and clean code to solve complex problems and create meaningful connections between brands and their audiences." color="var(--section-text-muted)" fontSize={16} />
                        <Element is={Button} text="Learn More" size="lg" />
                    </Element>
                </div>
            </div>
        </section>
    );
};

AboutSection.craft = {
    displayName: "About",
    props: {
        backgroundColor: "var(--section-bg)",
        paddingTop: 80,
        paddingBottom: 80,
        containerWidth: 1152,
    },
    related: {
        settings: createUniversalSettings(propMeta),
    },
};
