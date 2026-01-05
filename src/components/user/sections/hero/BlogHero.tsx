"use client";

import React, { useCallback } from "react";
import { useNode, Element } from "@craftjs/core";
import { Container } from "../../Container";
import { Heading } from "../../Heading";
import { Text } from "../../Text";
import { Button } from "../../Button";
import { Badge } from "../../Badge";
import { Emoji } from "../../Emoji";
import { createUniversalSettings, commonPropMeta, PropMetaMap, PROP_GROUPS } from "../../../editor/settings";
import { useAnimation, UseAnimationProps } from "../../../../hooks/useAnimation";

interface BlogHeroProps {
    backgroundColor?: string;
    accentColor?: string;
    cardBgColor?: string;
    cardBorderColor?: string;
}

interface FullBlogHeroProps extends BlogHeroProps, UseAnimationProps { }

const propMeta: PropMetaMap = {
    backgroundColor: { type: 'color', label: 'Background Color', group: PROP_GROUPS.COLORS },
    accentColor: { type: 'color', label: 'Accent Color', group: PROP_GROUPS.COLORS },
    cardBgColor: { type: 'color', label: 'Card Background', group: PROP_GROUPS.COLORS },
    cardBorderColor: { type: 'color', label: 'Card Border', group: PROP_GROUPS.COLORS },
    ...commonPropMeta.animationProps,
};

export const BlogHero = ({
    backgroundColor = "var(--section-bg)",
    accentColor = "#06b6d4",
    cardBgColor = "var(--section-card-bg)",
    cardBorderColor = "var(--editor-border)",
    ...animationProps
}: FullBlogHeroProps) => {
    const { connectors: { connect, drag } } = useNode();
    const { elementRef, animationStyles, animationClassName } = useAnimation(animationProps);

    const nodeRef = useCallback(
        (node: HTMLElement | null) => {
            if (node) connect(drag(node));
        },
        [connect, drag]
    );

    return (
        <section
            ref={(node) => {
                nodeRef(node);
                elementRef.current = node;
            }}
            className={`py-20 px-8 ${animationClassName}`}
            style={{ backgroundColor, ...animationStyles }}
        >
            <div className="max-w-6xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <Element
                        is={Container}
                        id="blog-hero-content"
                        backgroundColor="transparent"
                        padding={0}
                        flexDirection="column"
                        gap={20}
                        canvas
                    >
                        <Element is={Text} id="blog-tagline" text="WELCOME TO MY BLOG" color={accentColor} fontSize={14} fontWeight="bold" />
                        <Element is={Heading} id="blog-headline" text="Thoughts, Stories & Ideas" level={1} color="var(--section-text)" />
                        <Element is={Text} id="blog-description" text="Exploring technology, design, and creativity through words. Join me on this journey of discovery and learning." color="var(--section-text-muted)" fontSize={18} />
                        <Element is={Container} id="blog-hero-buttons" backgroundColor="transparent" padding={0} flexDirection="row" gap={16} canvas>
                            <Element is={Button} id="blog-btn-read" text="Read Articles" size="lg" variant="solid" />
                            <Element is={Button} id="blog-btn-subscribe" text="Subscribe" size="lg" variant="outline" />
                        </Element>
                    </Element>

                    <Element
                        is={Container}
                        id="blog-featured-card"
                        backgroundColor={cardBgColor}
                        padding={24}
                        borderRadius={16}
                        flexDirection="column"
                        gap={16}
                        canvas
                    >
                        <Element is={Badge} id="blog-featured-badge" text="Featured" backgroundColor={`${accentColor}20`} textColor={accentColor} />
                        <Element is={Heading} id="blog-featured-title" text="The Future of Web Development in 2024" level={3} color="var(--section-text)" />
                        <Element is={Text} id="blog-featured-excerpt" text="Discover the trends shaping the future of web development and how to stay ahead of the curve." color="var(--section-text-muted)" fontSize={14} />
                        <Element is={Container} id="blog-author-info" backgroundColor="transparent" padding={0} flexDirection="row" alignItems="center" gap={12} canvas>
                            <Element is={Emoji} id="blog-author-avatar" emoji="✍️" size={40} backgroundColor={accentColor} />
                            <Element is={Container} id="blog-author-details" backgroundColor="transparent" padding={0} flexDirection="column" gap={2} canvas>
                                <Element is={Text} id="blog-author-name" text="Author Name" color="var(--section-text)" fontSize={14} fontWeight="500" />
                                <Element is={Text} id="blog-read-time" text="5 min read" color="var(--section-text-muted)" fontSize={12} />
                            </Element>
                        </Element>
                    </Element>
                </div>
            </div>
        </section>
    );
};

BlogHero.craft = {
    displayName: "Blog Hero",
    props: {
        backgroundColor: "var(--section-bg)",
        accentColor: "#06b6d4",
        cardBgColor: "var(--section-card-bg)",
        cardBorderColor: "var(--editor-border)",
    },
    related: {
        settings: createUniversalSettings(propMeta),
    },
};
