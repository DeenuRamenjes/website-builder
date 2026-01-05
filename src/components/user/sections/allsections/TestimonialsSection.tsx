"use client";

import React, { useCallback } from "react";
import { useNode, Element } from "@craftjs/core";
import { Container } from "../../Container";
import { Heading } from "../../Heading";
import { Text } from "../../Text";
import { Icon } from "../../Icon";
import { Avatar } from "../../Avatar";
import { Spacer } from "../../Spacer";
import { createUniversalSettings, PropMetaMap, PROP_GROUPS } from "../../../editor/settings";

interface TestimonialsSectionProps {
    backgroundColor?: string;
    cardBgColor?: string;
    accentColor?: string;
    starColor?: string;
}

const propMeta: PropMetaMap = {
    backgroundColor: { type: 'color', label: 'Background Color', group: PROP_GROUPS.COLORS },
    cardBgColor: { type: 'color', label: 'Card Background', group: PROP_GROUPS.COLORS },
    accentColor: { type: 'color', label: 'Accent Color', group: PROP_GROUPS.COLORS },
    starColor: { type: 'color', label: 'Star Color', group: PROP_GROUPS.COLORS },
};

export const TestimonialsSection = ({
    backgroundColor = "var(--section-bg-alt)",
    cardBgColor = "var(--section-card-bg)",
    accentColor = "#7c3aed",
    starColor = "#eab308",
}: TestimonialsSectionProps) => {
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
                    id="testimonials-header"
                    backgroundColor="transparent"
                    padding={0}
                    flexDirection="column"
                    alignItems="center"
                    gap={12}
                    canvas
                >
                    <Element is={Heading} id="testimonials-title" text="What Our Clients Say" level={2} textAlign="center" color="var(--section-text)" />
                    <Element is={Text} id="testimonials-subtitle" text="Real feedback from businesses like yours" fontSize={18} textAlign="center" color="var(--section-text-muted)" />
                </Element>

                <Element is={Spacer} id="testimonials-spacer" height={48} />

                <Element
                    is={Container}
                    id="testimonials-grid"
                    backgroundColor="transparent"
                    padding={0}
                    flexDirection="row"
                    justifyContent="center"
                    gap={24}
                    canvas
                >
                    {/* Testimonial 1 */}
                    <Element
                        is={Container}
                        id="testimonial-1"
                        backgroundColor={cardBgColor}
                        padding={32}
                        borderRadius={16}
                        flexDirection="column"
                        gap={16}
                        canvas
                    >
                        <Element is={Container} id="t1-stars" backgroundColor="transparent" padding={0} flexDirection="row" gap={4} canvas>
                            <Element is={Icon} id="t1-star-1" name="Star" size={14} color={starColor} />
                            <Element is={Icon} id="t1-star-2" name="Star" size={14} color={starColor} />
                            <Element is={Icon} id="t1-star-3" name="Star" size={14} color={starColor} />
                            <Element is={Icon} id="t1-star-4" name="Star" size={14} color={starColor} />
                            <Element is={Icon} id="t1-star-5" name="Star" size={14} color={starColor} />
                        </Element>
                        <Element is={Text} id="t1-quote" text='"PageCraft has completely transformed how we build marketing pages. Its incredibly intuitive and fast."' fontSize={16} color="var(--section-text)" />
                        <Element is={Container} id="t1-author" backgroundColor="transparent" padding={0} flexDirection="row" alignItems="center" gap={12} canvas>
                            <Element is={Avatar} id="t1-avatar" initials="JD" size={48} backgroundColor={`${accentColor}20`} textColor={accentColor} />
                            <Element is={Container} id="t1-author-info" backgroundColor="transparent" padding={0} flexDirection="column" gap={2} canvas>
                                <Element is={Text} id="t1-name" text="Jane Doe" fontSize={16} fontWeight="600" color="var(--section-text)" />
                                <Element is={Text} id="t1-role" text="CEO at TechFlow" fontSize={12} color="var(--section-text-muted)" />
                            </Element>
                        </Element>
                    </Element>

                    {/* Testimonial 2 */}
                    <Element
                        is={Container}
                        id="testimonial-2"
                        backgroundColor={cardBgColor}
                        padding={32}
                        borderRadius={16}
                        flexDirection="column"
                        gap={16}
                        canvas
                    >
                        <Element is={Container} id="t2-stars" backgroundColor="transparent" padding={0} flexDirection="row" gap={4} canvas>
                            <Element is={Icon} id="t2-star-1" name="Star" size={14} color={starColor} />
                            <Element is={Icon} id="t2-star-2" name="Star" size={14} color={starColor} />
                            <Element is={Icon} id="t2-star-3" name="Star" size={14} color={starColor} />
                            <Element is={Icon} id="t2-star-4" name="Star" size={14} color={starColor} />
                            <Element is={Icon} id="t2-star-5" name="Star" size={14} color={starColor} />
                        </Element>
                        <Element is={Text} id="t2-quote" text='"The dragging experience is better than any other builder I ve used. The smooth transitions are a nice touch."' fontSize={16} color="var(--section-text)" />
                        <Element is={Container} id="t2-author" backgroundColor="transparent" padding={0} flexDirection="row" alignItems="center" gap={12} canvas>
                            <Element is={Avatar} id="t2-avatar" initials="AS" size={48} backgroundColor={`${accentColor}20`} textColor={accentColor} />
                            <Element is={Container} id="t2-author-info" backgroundColor="transparent" padding={0} flexDirection="column" gap={2} canvas>
                                <Element is={Text} id="t2-name" text="Alex Smith" fontSize={16} fontWeight="600" color="var(--section-text)" />
                                <Element is={Text} id="t2-role" text="Product Designer" fontSize={12} color="var(--section-text-muted)" />
                            </Element>
                        </Element>
                    </Element>

                    {/* Testimonial 3 */}
                    <Element
                        is={Container}
                        id="testimonial-3"
                        backgroundColor={cardBgColor}
                        padding={32}
                        borderRadius={16}
                        flexDirection="column"
                        gap={16}
                        canvas
                    >
                        <Element is={Container} id="t3-stars" backgroundColor="transparent" padding={0} flexDirection="row" gap={4} canvas>
                            <Element is={Icon} id="t3-star-1" name="Star" size={14} color={starColor} />
                            <Element is={Icon} id="t3-star-2" name="Star" size={14} color={starColor} />
                            <Element is={Icon} id="t3-star-3" name="Star" size={14} color={starColor} />
                            <Element is={Icon} id="t3-star-4" name="Star" size={14} color={starColor} />
                            <Element is={Icon} id="t3-star-5" name="Star" size={14} color={starColor} />
                        </Element>
                        <Element is={Text} id="t3-quote" text='"Finally a builder that gives us the flexibility we need without cluttering the interface. Highly recommended!"' fontSize={16} color="var(--section-text)" />
                        <Element is={Container} id="t3-author" backgroundColor="transparent" padding={0} flexDirection="row" alignItems="center" gap={12} canvas>
                            <Element is={Avatar} id="t3-avatar" initials="MK" size={48} backgroundColor={`${accentColor}20`} textColor={accentColor} />
                            <Element is={Container} id="t3-author-info" backgroundColor="transparent" padding={0} flexDirection="column" gap={2} canvas>
                                <Element is={Text} id="t3-name" text="Mark Koh" fontSize={16} fontWeight="600" color="var(--section-text)" />
                                <Element is={Text} id="t3-role" text="Marketing Lead" fontSize={12} color="var(--section-text-muted)" />
                            </Element>
                        </Element>
                    </Element>
                </Element>
            </div>
        </section>
    );
};

TestimonialsSection.craft = {
    displayName: "Testimonials Section",
    props: {
        backgroundColor: "var(--section-bg-alt)",
        cardBgColor: "var(--section-card-bg)",
        accentColor: "#7c3aed",
        starColor: "#eab308",
    },
    related: {
        settings: createUniversalSettings(propMeta),
    },
};
