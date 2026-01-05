"use client";

import React, { useCallback } from "react";
import { useNode, Element } from "@craftjs/core";
import { Container } from "../../Container";
import { Heading } from "../../Heading";
import { Text } from "../../Text";
import { Avatar } from "../../Avatar";
import { Spacer } from "../../Spacer";
import { createUniversalSettings, PropMetaMap, PROP_GROUPS } from "../../../editor/settings";

interface TeamSectionProps {
    backgroundColor?: string;
    accentColor?: string;
    avatarBgColor?: string;
}

const propMeta: PropMetaMap = {
    backgroundColor: { type: 'color', label: 'Background Color', group: PROP_GROUPS.COLORS },
    avatarBgColor: { type: 'color', label: 'Avatar Background', group: PROP_GROUPS.COLORS },
    accentColor: { type: 'color', label: 'Accent Color', group: PROP_GROUPS.COLORS },
};

export const TeamSection = ({
    backgroundColor = "var(--section-bg)",
    accentColor = "#7c3aed",
    avatarBgColor = "rgba(124, 58, 237, 0.1)",
}: TeamSectionProps) => {
    const { connectors: { connect, drag } } = useNode();

    const ref = useCallback(
        (node: HTMLElement | null) => {
            if (node) connect(drag(node));
        },
        [connect, drag]
    );

    return (
        <section ref={ref} className="py-20 px-8" style={{ backgroundColor }}>
            <div className="max-w-6xl mx-auto">
                <Element
                    is={Container}
                    id="team-header"
                    backgroundColor="transparent"
                    padding={0}
                    flexDirection="column"
                    alignItems="center"
                    gap={12}
                    canvas
                >
                    <Element is={Heading} id="team-title" text="Meet Our Experts" level={2} textAlign="center" color="var(--section-text)" />
                    <Element is={Text} id="team-subtitle" text="The passionate people behind our success" fontSize={18} textAlign="center" color="var(--section-text-muted)" />
                </Element>

                <Element is={Spacer} id="team-spacer" height={48} />

                <Element
                    is={Container}
                    id="team-grid"
                    backgroundColor="transparent"
                    padding={0}
                    flexDirection="row"
                    justifyContent="center"
                    gap={48}
                    canvas
                >
                    <Element
                        is={Container}
                        id="team-member-1"
                        backgroundColor="transparent"
                        padding={0}
                        flexDirection="column"
                        alignItems="center"
                        gap={12}
                        canvas
                    >
                        <Element is={Avatar} id="team-avatar-1" initials="SJ" size={128} backgroundColor={avatarBgColor} textColor={accentColor} />
                        <Element is={Text} id="team-name-1" text="Sarah Johnson" fontSize={20} fontWeight="bold" textAlign="center" color="var(--section-text)" />
                        <Element is={Text} id="team-role-1" text="Lead Designer" fontSize={14} textAlign="center" color="var(--section-text-muted)" />
                    </Element>

                    <Element
                        is={Container}
                        id="team-member-2"
                        backgroundColor="transparent"
                        padding={0}
                        flexDirection="column"
                        alignItems="center"
                        gap={12}
                        canvas
                    >
                        <Element is={Avatar} id="team-avatar-2" initials="DC" size={128} backgroundColor={avatarBgColor} textColor={accentColor} />
                        <Element is={Text} id="team-name-2" text="David Chen" fontSize={20} fontWeight="bold" textAlign="center" color="var(--section-text)" />
                        <Element is={Text} id="team-role-2" text="Technical Architect" fontSize={14} textAlign="center" color="var(--section-text-muted)" />
                    </Element>

                    <Element
                        is={Container}
                        id="team-member-3"
                        backgroundColor="transparent"
                        padding={0}
                        flexDirection="column"
                        alignItems="center"
                        gap={12}
                        canvas
                    >
                        <Element is={Avatar} id="team-avatar-3" initials="ER" size={128} backgroundColor={avatarBgColor} textColor={accentColor} />
                        <Element is={Text} id="team-name-3" text="Elena Rodriguez" fontSize={20} fontWeight="bold" textAlign="center" color="var(--section-text)" />
                        <Element is={Text} id="team-role-3" text="Product Manager" fontSize={14} textAlign="center" color="var(--section-text-muted)" />
                    </Element>

                    <Element
                        is={Container}
                        id="team-member-4"
                        backgroundColor="transparent"
                        padding={0}
                        flexDirection="column"
                        alignItems="center"
                        gap={12}
                        canvas
                    >
                        <Element is={Avatar} id="team-avatar-4" initials="JW" size={128} backgroundColor={avatarBgColor} textColor={accentColor} />
                        <Element is={Text} id="team-name-4" text="James Wilson" fontSize={20} fontWeight="bold" textAlign="center" color="var(--section-text)" />
                        <Element is={Text} id="team-role-4" text="Marketing Director" fontSize={14} textAlign="center" color="var(--section-text-muted)" />
                    </Element>
                </Element>
            </div>
        </section>
    );
};

TeamSection.craft = {
    displayName: "Team Section",
    props: {
        backgroundColor: "var(--section-bg)",
        accentColor: "#7c3aed",
        avatarBgColor: "rgba(124, 58, 237, 0.1)",
    },
    related: {
        settings: createUniversalSettings(propMeta),
    },
};
