"use client";

import React, { useCallback } from "react";
import { useNode, Element } from "@craftjs/core";
import { Container } from "../../Container";
import { Heading } from "../../Heading";
import { Text } from "../../Text";
import { Button } from "../../Button";
import { createUniversalSettings, PropMetaMap, PROP_GROUPS } from "../../../editor/settings";

interface CTASectionProps {
    backgroundColor?: string;
    buttonBgColor?: string;
    buttonTextColor?: string;
}

const propMeta: PropMetaMap = {
    backgroundColor: { type: 'color', label: 'Background Color', group: PROP_GROUPS.COLORS },
    buttonBgColor: { type: 'color', label: 'Button Background', group: PROP_GROUPS.COLORS },
    buttonTextColor: { type: 'color', label: 'Button Text Color', group: PROP_GROUPS.COLORS },
};

export const CTASection = ({
    backgroundColor = "#7c3aed",
    buttonBgColor = "#ffffff",
    buttonTextColor = "#7c3aed",
}: CTASectionProps) => {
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
        <div ref={ref} className="craft-node section-theme">
            <Element
                id="cta-container"
                is={Container}
                backgroundColor={backgroundColor}
                padding={60}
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
    );
};

CTASection.craft = {
    displayName: "CTA Section",
    props: {
        backgroundColor: "#7c3aed",
        buttonBgColor: "#ffffff",
        buttonTextColor: "#7c3aed",
    },
    related: {
        settings: createUniversalSettings(propMeta),
    },
};
