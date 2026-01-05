"use client";

import React, { useCallback } from "react";
import { useNode, Element } from "@craftjs/core";
import { Container } from "../../Container";
import { Heading } from "../../Heading";
import { Text } from "../../Text";
import { Spacer } from "../../Spacer";
import { createUniversalSettings, PropMetaMap, PROP_GROUPS } from "../../../editor/settings";

interface SkillsSectionProps {
    backgroundColor?: string;
    accentColor?: string;
}

const propMeta: PropMetaMap = {
    backgroundColor: { type: 'color', label: 'Background Color', group: PROP_GROUPS.COLORS },
    accentColor: { type: 'color', label: 'Accent Color', group: PROP_GROUPS.COLORS },
};

export const SkillsSection = ({
    backgroundColor = "var(--section-bg-alt)",
    accentColor = "#7c3aed",
}: SkillsSectionProps) => {
    const { connectors: { connect, drag } } = useNode();

    const ref = useCallback(
        (node: HTMLElement | null) => {
            if (node) connect(drag(node));
        },
        [connect, drag]
    );

    return (
        <section ref={ref} className="py-20 px-8" style={{ backgroundColor }}>
            <div className="max-w-4xl mx-auto">
                <Element
                    is={Container}
                    id="skills-header"
                    backgroundColor="transparent"
                    padding={0}
                    flexDirection="column"
                    alignItems="center"
                    gap={12}
                    canvas
                >
                    <Element is={Heading} id="skills-title" text="Skills & Expertise" level={2} textAlign="center" color="var(--section-text)" />
                    <Element is={Text} id="skills-subtitle" text="Technologies and tools I work with" fontSize={18} textAlign="center" color="var(--section-text-muted)" />
                </Element>

                <Element is={Spacer} id="skills-spacer" height={48} />

                <Element
                    is={Container}
                    id="skills-list"
                    backgroundColor="transparent"
                    padding={0}
                    flexDirection="column"
                    gap={24}
                    canvas
                >
                    {/* Skill 1 */}
                    <Element is={Container} id="skill-1" backgroundColor="transparent" padding={0} flexDirection="column" gap={8} canvas>
                        <Element is={Container} id="skill-1-header" backgroundColor="transparent" padding={0} flexDirection="row" justifyContent="space-between" canvas>
                            <Element is={Text} id="skill-1-name" text="React / Next.js" fontSize={16} fontWeight="500" color="var(--section-text)" />
                            <Element is={Text} id="skill-1-percent" text="95%" fontSize={14} color="var(--section-text-muted)" />
                        </Element>
                        <div className="h-3 rounded-full overflow-hidden" style={{ backgroundColor: "var(--section-card-bg)" }}>
                            <div className="h-full rounded-full" style={{ width: "95%", background: `linear-gradient(90deg, ${accentColor} 0%, #ec4899 100%)` }} />
                        </div>
                    </Element>

                    {/* Skill 2 */}
                    <Element is={Container} id="skill-2" backgroundColor="transparent" padding={0} flexDirection="column" gap={8} canvas>
                        <Element is={Container} id="skill-2-header" backgroundColor="transparent" padding={0} flexDirection="row" justifyContent="space-between" canvas>
                            <Element is={Text} id="skill-2-name" text="Node.js" fontSize={16} fontWeight="500" color="var(--section-text)" />
                            <Element is={Text} id="skill-2-percent" text="90%" fontSize={14} color="var(--section-text-muted)" />
                        </Element>
                        <div className="h-3 rounded-full overflow-hidden" style={{ backgroundColor: "var(--section-card-bg)" }}>
                            <div className="h-full rounded-full" style={{ width: "90%", background: `linear-gradient(90deg, ${accentColor} 0%, #ec4899 100%)` }} />
                        </div>
                    </Element>

                    {/* Skill 3 */}
                    <Element is={Container} id="skill-3" backgroundColor="transparent" padding={0} flexDirection="column" gap={8} canvas>
                        <Element is={Container} id="skill-3-header" backgroundColor="transparent" padding={0} flexDirection="row" justifyContent="space-between" canvas>
                            <Element is={Text} id="skill-3-name" text="TypeScript" fontSize={16} fontWeight="500" color="var(--section-text)" />
                            <Element is={Text} id="skill-3-percent" text="85%" fontSize={14} color="var(--section-text-muted)" />
                        </Element>
                        <div className="h-3 rounded-full overflow-hidden" style={{ backgroundColor: "var(--section-card-bg)" }}>
                            <div className="h-full rounded-full" style={{ width: "85%", background: `linear-gradient(90deg, ${accentColor} 0%, #ec4899 100%)` }} />
                        </div>
                    </Element>

                    {/* Skill 4 */}
                    <Element is={Container} id="skill-4" backgroundColor="transparent" padding={0} flexDirection="column" gap={8} canvas>
                        <Element is={Container} id="skill-4-header" backgroundColor="transparent" padding={0} flexDirection="row" justifyContent="space-between" canvas>
                            <Element is={Text} id="skill-4-name" text="UI/UX Design" fontSize={16} fontWeight="500" color="var(--section-text)" />
                            <Element is={Text} id="skill-4-percent" text="88%" fontSize={14} color="var(--section-text-muted)" />
                        </Element>
                        <div className="h-3 rounded-full overflow-hidden" style={{ backgroundColor: "var(--section-card-bg)" }}>
                            <div className="h-full rounded-full" style={{ width: "88%", background: `linear-gradient(90deg, ${accentColor} 0%, #ec4899 100%)` }} />
                        </div>
                    </Element>
                </Element>
            </div>
        </section>
    );
};

SkillsSection.craft = {
    displayName: "Skills",
    props: {
        backgroundColor: "var(--section-bg-alt)",
        accentColor: "#7c3aed",
    },
    related: {
        settings: createUniversalSettings(propMeta),
    },
};
