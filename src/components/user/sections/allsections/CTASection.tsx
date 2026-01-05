"use client";

import React, { useCallback } from "react";
import { useNode, Element } from "@craftjs/core";
import { Container } from "../../Container";
import { Heading } from "../../Heading";
import { Text } from "../../Text";
import { Button } from "../../Button";
import { createUniversalSettings, commonPropMeta, PropMetaMap, PROP_GROUPS } from "../../../editor/settings";
import { useAnimation, UseAnimationProps } from "../../../../hooks/useAnimation";

interface CTASectionProps {
    backgroundColor?: string;
    paddingTop?: number;
    paddingBottom?: number;
    containerWidth?: number;
    buttonBgColor?: string;
    buttonTextColor?: string;
}

interface FullCTASectionProps extends CTASectionProps, UseAnimationProps { }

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
    buttonBgColor: {
        type: 'color',
        label: 'Button Background',
        group: PROP_GROUPS.COLORS,
    },
    buttonTextColor: {
        type: 'color',
        label: 'Button Text Color',
        group: PROP_GROUPS.COLORS,
    },
    ...commonPropMeta.animationProps,
};

export const CTASection = ({
    backgroundColor = "#7c3aed",
    paddingTop = 80,
    paddingBottom = 80,
    containerWidth = 1152,
    buttonBgColor = "#ffffff",
    buttonTextColor = "#7c3aed",
    ...animationProps
}: FullCTASectionProps) => {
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
                <Element
                    id="cta-container"
                    is={Container}
                    backgroundColor="transparent"
                    padding={0}
                    minHeight={200}
                    flexDirection="column"
                    alignItems="center"
                    justifyContent="center"
                    gap={20}
                    canvas
                >
                    <Element is={Heading} id="cta-title" text="Ready to Get Started?" level={2} textAlign="center" color="#ffffff" />
                    <Element is={Text} id="cta-description" text="Join thousands of users building amazing websites." fontSize={16} textAlign="center" color="rgba(255,255,255,0.8)" />
                    <Element is={Button} id="cta-button" text="Start Building Free" size="lg" variant="solid" backgroundColor={buttonBgColor} textColor={buttonTextColor} />
                </Element>
            </div>
        </section>
    );
};

CTASection.craft = {
    displayName: "CTA Section",
    props: {
        backgroundColor: "#7c3aed",
        paddingTop: 80,
        paddingBottom: 80,
        containerWidth: 1152,
        buttonBgColor: "#ffffff",
        buttonTextColor: "#7c3aed",
    },
    related: {
        settings: createUniversalSettings(propMeta),
    },
};
