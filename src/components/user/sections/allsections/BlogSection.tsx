"use client";

import React, { useCallback } from "react";
import { useNode, Element } from "@craftjs/core";
import { Container } from "../../Container";
import { Heading } from "../../Heading";
import { Text } from "../../Text";
import { Button } from "../../Button";
import { Badge } from "../../Badge";
import { Emoji } from "../../Emoji";
import { Spacer } from "../../Spacer";
import { createUniversalSettings, PropMetaMap, PROP_GROUPS } from "../../../editor/settings";

interface BlogSectionProps {
    backgroundColor?: string;
    cardBgColor?: string;
    accentColor?: string;
}

const propMeta: PropMetaMap = {
    backgroundColor: { type: 'color', label: 'Background Color', group: PROP_GROUPS.COLORS },
    cardBgColor: { type: 'color', label: 'Card Background', group: PROP_GROUPS.COLORS },
    accentColor: { type: 'color', label: 'Accent Color', group: PROP_GROUPS.COLORS },
};

export const BlogSection = ({
    backgroundColor = "var(--section-bg)",
    cardBgColor = "var(--section-card-bg)",
    accentColor = "#7c3aed",
}: BlogSectionProps) => {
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
                    id="blog-header"
                    backgroundColor="transparent"
                    padding={0}
                    flexDirection="row"
                    justifyContent="space-between"
                    alignItems="center"
                    canvas
                >
                    <Element is={Container} id="blog-header-text" backgroundColor="transparent" padding={0} flexDirection="column" gap={8} canvas>
                        <Element is={Heading} id="blog-title" text="Latest Articles" level={2} color="var(--section-text)" />
                        <Element is={Text} id="blog-subtitle" text="Insights and updates from our team" fontSize={16} color="var(--section-text-muted)" />
                    </Element>
                    <Element is={Button} id="blog-view-all" text="View All" variant="outline" />
                </Element>

                <Element is={Spacer} id="blog-spacer" height={48} />

                <Element
                    is={Container}
                    id="blog-posts"
                    backgroundColor="transparent"
                    padding={0}
                    flexDirection="row"
                    gap={24}
                    canvas
                >
                    {/* Blog Post 1 */}
                    <Element is={Container} id="blog-post-1" backgroundColor="transparent" padding={0} flexDirection="column" gap={12} canvas>
                        <Element is={Container} id="blog-post-1-image" backgroundColor={cardBgColor} padding={40} borderRadius={16} flexDirection="column" alignItems="center" justifyContent="center" canvas>
                            <Element is={Emoji} id="blog-post-1-emoji" emoji="📝" size={48} backgroundColor="transparent" />
                        </Element>
                        <Element is={Badge} id="blog-post-1-category" text="Design" backgroundColor={`${accentColor}20`} textColor={accentColor} />
                        <Element is={Text} id="blog-post-1-title" text="The Future of Web Design in 2024" fontSize={18} fontWeight="bold" color="var(--section-text)" />
                        <Element is={Container} id="blog-post-1-meta" backgroundColor="transparent" padding={0} flexDirection="row" gap={8} canvas>
                            <Element is={Text} id="blog-post-1-date" text="Jan 15, 2024" fontSize={14} color="var(--section-text-muted)" />
                            <Element is={Text} id="blog-post-1-dot" text="•" fontSize={14} color="var(--section-text-muted)" />
                            <Element is={Text} id="blog-post-1-time" text="5 min read" fontSize={14} color="var(--section-text-muted)" />
                        </Element>
                    </Element>

                    {/* Blog Post 2 */}
                    <Element is={Container} id="blog-post-2" backgroundColor="transparent" padding={0} flexDirection="column" gap={12} canvas>
                        <Element is={Container} id="blog-post-2-image" backgroundColor={cardBgColor} padding={40} borderRadius={16} flexDirection="column" alignItems="center" justifyContent="center" canvas>
                            <Element is={Emoji} id="blog-post-2-emoji" emoji="💻" size={48} backgroundColor="transparent" />
                        </Element>
                        <Element is={Badge} id="blog-post-2-category" text="Development" backgroundColor={`${accentColor}20`} textColor={accentColor} />
                        <Element is={Text} id="blog-post-2-title" text="Why Next.js is Taking Over" fontSize={18} fontWeight="bold" color="var(--section-text)" />
                        <Element is={Container} id="blog-post-2-meta" backgroundColor="transparent" padding={0} flexDirection="row" gap={8} canvas>
                            <Element is={Text} id="blog-post-2-date" text="Jan 10, 2024" fontSize={14} color="var(--section-text-muted)" />
                            <Element is={Text} id="blog-post-2-dot" text="•" fontSize={14} color="var(--section-text-muted)" />
                            <Element is={Text} id="blog-post-2-time" text="8 min read" fontSize={14} color="var(--section-text-muted)" />
                        </Element>
                    </Element>

                    {/* Blog Post 3 */}
                    <Element is={Container} id="blog-post-3" backgroundColor="transparent" padding={0} flexDirection="column" gap={12} canvas>
                        <Element is={Container} id="blog-post-3-image" backgroundColor={cardBgColor} padding={40} borderRadius={16} flexDirection="column" alignItems="center" justifyContent="center" canvas>
                            <Element is={Emoji} id="blog-post-3-emoji" emoji="📈" size={48} backgroundColor="transparent" />
                        </Element>
                        <Element is={Badge} id="blog-post-3-category" text="Business" backgroundColor={`${accentColor}20`} textColor={accentColor} />
                        <Element is={Text} id="blog-post-3-title" text="Growing Your Startup in a Recession" fontSize={18} fontWeight="bold" color="var(--section-text)" />
                        <Element is={Container} id="blog-post-3-meta" backgroundColor="transparent" padding={0} flexDirection="row" gap={8} canvas>
                            <Element is={Text} id="blog-post-3-date" text="Jan 5, 2024" fontSize={14} color="var(--section-text-muted)" />
                            <Element is={Text} id="blog-post-3-dot" text="•" fontSize={14} color="var(--section-text-muted)" />
                            <Element is={Text} id="blog-post-3-time" text="6 min read" fontSize={14} color="var(--section-text-muted)" />
                        </Element>
                    </Element>
                </Element>
            </div>
        </section>
    );
};

BlogSection.craft = {
    displayName: "Blog",
    props: {
        backgroundColor: "var(--section-bg)",
        cardBgColor: "var(--section-card-bg)",
        accentColor: "#7c3aed",
    },
    related: {
        settings: createUniversalSettings(propMeta),
    },
};
