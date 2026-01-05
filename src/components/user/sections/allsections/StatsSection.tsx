"use client";

import React, { useCallback } from "react";
import { useNode, Element } from "@craftjs/core";
import { Container } from "../../Container";
import { Heading } from "../../Heading";
import { Stat } from "../../Stat";
import { createUniversalSettings, commonPropMeta, PropMetaMap, PROP_GROUPS } from "../../../editor/settings";
import { useAnimation, UseAnimationProps } from "../../../../hooks/useAnimation";

interface StatsSectionProps {
    gradientFrom?: string;
    gradientTo?: string;
    paddingTop?: number;
    paddingBottom?: number;
    containerWidth?: number;
    stats?: { value: string; label: string }[];
}

interface FullStatsSectionProps extends StatsSectionProps, UseAnimationProps { }

const propMeta: PropMetaMap = {
    gradientFrom: {
        type: 'color',
        label: 'Gradient Start',
        group: PROP_GROUPS.COLORS,
    },
    gradientTo: {
        type: 'color',
        label: 'Gradient End',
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
    stats: {
        type: 'array',
        label: 'Stats',
        group: PROP_GROUPS.CONTENT,
        arrayItemSchema: {
            value: { type: 'text', label: 'Value' },
            label: { type: 'text', label: 'Label' },
        }
    },
    ...commonPropMeta.animationProps,
};

export const StatsSection = ({
    gradientFrom = "#7c3aed",
    gradientTo = "#ec4899",
    paddingTop = 80,
    paddingBottom = 80,
    containerWidth = 1152,
    stats = [
        { value: "500+", label: "Projects Completed" },
        { value: "100+", label: "Happy Clients" },
        { value: "50+", label: "Team Members" },
        { value: "10+", label: "Years Experience" }
    ],
    ...animationProps
}: FullStatsSectionProps) => {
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
                background: `linear-gradient(135deg, ${gradientFrom} 0%, ${gradientTo} 100%)`,
                paddingTop: `${paddingTop}px`,
                paddingBottom: `${paddingBottom}px`,
                paddingLeft: '32px',
                paddingRight: '32px',
                ...animationStyles
            }}
        >
            <div style={{ maxWidth: `${containerWidth}px` }} className="mx-auto">
                {/* Header Canvas - Users can add/edit/rearrange heading content */}
                <Element
                    is={Container}
                    id="stats-header"
                    backgroundColor="transparent"
                    padding={0}
                    flexDirection="column"
                    alignItems="center"
                    gap={0}
                    minHeight={0}
                    canvas
                >
                    <Element is={Heading} text="Our Impact in Numbers" level={2} color="#ffffff" textAlign="center" />
                </Element>

                {/* Stats Grid - Canvas container for stat items */}
                <div style={{ marginTop: 48 }}>
                    <Element
                        is={Container}
                        id="stats-grid"
                        backgroundColor="transparent"
                        padding={0}
                        flexDirection="row"
                        justifyContent="center"
                        gap={32}
                        minHeight={0}
                        canvas
                    >
                        {stats.map((stat, index) => (
                            <Stat
                                key={index}
                                value={stat.value}
                                label={stat.label}
                                valueColor="#ffffff"
                                labelColor="rgba(255,255,255,0.8)"
                                backgroundColor="rgba(255,255,255,0.1)"
                                borderRadius={16}
                            />
                        ))}
                    </Element>
                </div>
            </div>
        </section>
    );
};

StatsSection.craft = {
    displayName: "Stats",
    props: {
        gradientFrom: "#7c3aed",
        gradientTo: "#ec4899",
        paddingTop: 80,
        paddingBottom: 80,
        containerWidth: 1152,
        stats: [
            { value: "500+", label: "Projects Completed" },
            { value: "100+", label: "Happy Clients" },
            { value: "50+", label: "Team Members" },
            { value: "10+", label: "Years Experience" }
        ],
    },
    related: {
        settings: createUniversalSettings(propMeta),
    },
};
