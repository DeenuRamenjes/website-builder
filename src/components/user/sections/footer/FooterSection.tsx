"use client";

import React, { useCallback } from "react";
import { useNode, Element } from "@craftjs/core";
import { createUniversalSettings, commonPropMeta, PropMetaMap, PROP_GROUPS } from "../../../editor/settings";
import { useAnimation, UseAnimationProps } from "../../../../hooks/useAnimation";
import { Container } from "../../Container";
import { Text } from "../../Text";

interface FooterSectionProps extends UseAnimationProps { }

export const FooterSection = ({ ...animationProps }: FooterSectionProps) => {
    const { connectors: { connect, drag } } = useNode();
    const { elementRef, animationStyles, animationClassName } = useAnimation(animationProps);

    const nodeRef = useCallback(
        (node: HTMLElement | null) => {
            if (node) connect(drag(node));
        },
        [connect, drag]
    );

    return (
        <div
            ref={(node) => {
                nodeRef(node);
                elementRef.current = node;
            }}
            className={`craft-node ${animationClassName}`}
            style={animationStyles}
        >
            <Element
                id="footer-container"
                is={Container}
                backgroundColor="var(--section-footer-bg)"
                padding={40}
                minHeight={100}
                flexDirection="column"
                alignItems="center"
                justifyContent="center"
                gap={16}
                canvas
            >
                <Text text="© 2024 Your Company. All rights reserved." fontSize={14} textAlign="center" color="var(--section-text-muted)" />
                <Element id="footer-links" is={Container} flexDirection="row" gap={24} backgroundColor="transparent" padding={0} canvas>
                    <Text text="Privacy Policy" fontSize={14} color="var(--section-text-muted)" />
                    <Text text="Terms of Service" fontSize={14} color="var(--section-text-muted)" />
                    <Text text="Contact" fontSize={14} color="var(--section-text-muted)" />
                </Element>
            </Element>
        </div>
    );
};

FooterSection.craft = {
    displayName: "Footer Section",
    related: {
        settings: createUniversalSettings(commonPropMeta.animationProps),
    },
};
