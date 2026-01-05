"use client";

import React, { useCallback } from "react";
import { useNode, Element } from "@craftjs/core";
import { Container } from "../../Container";
import { Heading } from "../../Heading";
import { Text } from "../../Text";
import { Icon } from "../../Icon";
import { Spacer } from "../../Spacer";
import { createUniversalSettings, PropMetaMap, PROP_GROUPS } from "../../../editor/settings";

interface FAQSectionProps {
    backgroundColor?: string;
    cardBgColor?: string;
    accentColor?: string;
}

const propMeta: PropMetaMap = {
    backgroundColor: { type: 'color', label: 'Background Color', group: PROP_GROUPS.COLORS },
    cardBgColor: { type: 'color', label: 'Card Background', group: PROP_GROUPS.COLORS },
    accentColor: { type: 'color', label: 'Accent Color', group: PROP_GROUPS.COLORS },
};

export const FAQSection = ({
    backgroundColor = "var(--section-bg)",
    cardBgColor = "var(--section-card-bg)",
    accentColor = "#7c3aed",
}: FAQSectionProps) => {
    const { connectors: { connect, drag } } = useNode();

    const ref = useCallback(
        (node: HTMLElement | null) => {
            if (node) connect(drag(node));
        },
        [connect, drag]
    );

    return (
        <section ref={ref} className="py-20 px-8" style={{ backgroundColor }}>
            <div className="max-w-3xl mx-auto">
                <Element
                    is={Container}
                    id="faq-header"
                    backgroundColor="transparent"
                    padding={0}
                    flexDirection="column"
                    alignItems="center"
                    gap={12}
                    canvas
                >
                    <Element is={Heading} id="faq-title" text="Frequently Asked Questions" level={2} textAlign="center" color="var(--section-text)" />
                    <Element is={Text} id="faq-subtitle" text="Everything you need to know about our services" fontSize={18} textAlign="center" color="var(--section-text-muted)" />
                </Element>

                <Element is={Spacer} id="faq-spacer" height={48} />

                <Element
                    is={Container}
                    id="faq-items"
                    backgroundColor="transparent"
                    padding={0}
                    flexDirection="column"
                    gap={16}
                    canvas
                >
                    {/* FAQ 1 */}
                    <Element
                        is={Container}
                        id="faq-1"
                        backgroundColor={cardBgColor}
                        padding={24}
                        borderRadius={12}
                        flexDirection="column"
                        gap={12}
                        canvas
                    >
                        <Element is={Container} id="faq-1-header" backgroundColor="transparent" padding={0} flexDirection="row" justifyContent="space-between" alignItems="center" canvas>
                            <Element is={Text} id="faq-1-question" text="How does PageCraft work?" fontSize={18} fontWeight="600" color="var(--section-text)" />
                            <Element is={Icon} id="faq-1-icon" name="ChevronDown" size={20} color={accentColor} />
                        </Element>
                        <Element is={Text} id="faq-1-answer" text="PageCraft is a drag-and-drop website builder that allows you to create professional websites without writing a single line of code. Simply drag components from the sidebar and customize them." fontSize={15} color="var(--section-text-muted)" />
                    </Element>

                    {/* FAQ 2 */}
                    <Element
                        is={Container}
                        id="faq-2"
                        backgroundColor={cardBgColor}
                        padding={24}
                        borderRadius={12}
                        flexDirection="column"
                        gap={12}
                        canvas
                    >
                        <Element is={Container} id="faq-2-header" backgroundColor="transparent" padding={0} flexDirection="row" justifyContent="space-between" alignItems="center" canvas>
                            <Element is={Text} id="faq-2-question" text="Is it mobile responsive?" fontSize={18} fontWeight="600" color="var(--section-text)" />
                            <Element is={Icon} id="faq-2-icon" name="ChevronDown" size={20} color={accentColor} />
                        </Element>
                        <Element is={Text} id="faq-2-answer" text="Yes! All sections and components are built to be fully responsive. You can even preview how your site looks on tablet and mobile devices directly in the editor." fontSize={15} color="var(--section-text-muted)" />
                    </Element>

                    {/* FAQ 3 */}
                    <Element
                        is={Container}
                        id="faq-3"
                        backgroundColor={cardBgColor}
                        padding={24}
                        borderRadius={12}
                        flexDirection="column"
                        gap={12}
                        canvas
                    >
                        <Element is={Container} id="faq-3-header" backgroundColor="transparent" padding={0} flexDirection="row" justifyContent="space-between" alignItems="center" canvas>
                            <Element is={Text} id="faq-3-question" text="Can I export my website?" fontSize={18} fontWeight="600" color="var(--section-text)" />
                            <Element is={Icon} id="faq-3-icon" name="ChevronDown" size={20} color={accentColor} />
                        </Element>
                        <Element is={Text} id="faq-3-answer" text="Absolutely. You can save your design and export it as clean, production-ready code whenever you're ready to go live." fontSize={15} color="var(--section-text-muted)" />
                    </Element>

                    {/* FAQ 4 */}
                    <Element
                        is={Container}
                        id="faq-4"
                        backgroundColor={cardBgColor}
                        padding={24}
                        borderRadius={12}
                        flexDirection="column"
                        gap={12}
                        canvas
                    >
                        <Element is={Container} id="faq-4-header" backgroundColor="transparent" padding={0} flexDirection="row" justifyContent="space-between" alignItems="center" canvas>
                            <Element is={Text} id="faq-4-question" text="Do you offer custom themes?" fontSize={18} fontWeight="600" color="var(--section-text)" />
                            <Element is={Icon} id="faq-4-icon" name="ChevronDown" size={20} color={accentColor} />
                        </Element>
                        <Element is={Text} id="faq-4-answer" text="We provide built-in light and dark themes, and you can further customize every color and style to match your brand identity perfectly." fontSize={15} color="var(--section-text-muted)" />
                    </Element>
                </Element>
            </div>
        </section>
    );
};

FAQSection.craft = {
    displayName: "FAQ Section",
    props: {
        backgroundColor: "var(--section-bg)",
        cardBgColor: "var(--section-card-bg)",
        accentColor: "#7c3aed",
    },
    related: {
        settings: createUniversalSettings(propMeta),
    },
};
