"use client";

import React, { useCallback } from "react";
import { useNode, Element } from "@craftjs/core";
import { Container } from "../../Container";
import { Heading } from "../../Heading";
import { Stat } from "../../Stat";
import { createUniversalSettings, PropMetaMap, PROP_GROUPS } from "../../../editor/settings";

interface StatsSectionProps {
    gradientFrom?: string;
    gradientTo?: string;
    padding?: number;
}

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
    padding: {
        type: 'range',
        label: 'Section Padding',
        group: PROP_GROUPS.LAYOUT,
        min: 20,
        max: 120,
        step: 4,
    },
};

export const StatsSection = ({
    gradientFrom = "#7c3aed",
    gradientTo = "#ec4899",
    padding = 80,
}: StatsSectionProps) => {
    const {
        connectors: { connect, drag },
    } = useNode();

    const ref = useCallback(
        (node: HTMLElement | null) => {
            if (node) {
                connect(drag(node));
            }
        },
        [connect, drag]
    );

    return (
        <section
            ref={ref}
            style={{
                background: `linear-gradient(135deg, ${gradientFrom} 0%, ${gradientTo} 100%)`,
                padding: `${padding}px 32px`
            }}
        >
            <div className="max-w-6xl mx-auto">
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
                        {/* Each stat is individually selectable and editable */}
                        <Element is={Stat} value="500+" label="Projects Completed" valueColor="#ffffff" labelColor="rgba(255,255,255,0.8)" backgroundColor="rgba(255,255,255,0.1)" borderRadius={16} />
                        <Element is={Stat} value="100+" label="Happy Clients" valueColor="#ffffff" labelColor="rgba(255,255,255,0.8)" backgroundColor="rgba(255,255,255,0.1)" borderRadius={16} />
                        <Element is={Stat} value="50+" label="Team Members" valueColor="#ffffff" labelColor="rgba(255,255,255,0.8)" backgroundColor="rgba(255,255,255,0.1)" borderRadius={16} />
                        <Element is={Stat} value="10+" label="Years Experience" valueColor="#ffffff" labelColor="rgba(255,255,255,0.8)" backgroundColor="rgba(255,255,255,0.1)" borderRadius={16} />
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
        padding: 80,
    },
    related: {
        settings: createUniversalSettings(propMeta),
    },
};
