"use client";

import React, { useCallback } from "react";
import { useNode, Element } from "@craftjs/core";
import { Container } from "../../Container";
import { Heading } from "../../Heading";
import { Text } from "../../Text";
import { Spacer } from "../../Spacer";
import { createUniversalSettings, PropMetaMap, PROP_GROUPS } from "../../../editor/settings";

interface MenuSectionProps {
    backgroundColor?: string;
    accentColor?: string;
}

const propMeta: PropMetaMap = {
    backgroundColor: { type: 'color', label: 'Background Color', group: PROP_GROUPS.COLORS },
    accentColor: { type: 'color', label: 'Accent Color', group: PROP_GROUPS.COLORS },
};

export const MenuSection = ({
    backgroundColor = "var(--section-bg)",
    accentColor = "#c9a55c",
}: MenuSectionProps) => {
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
                    id="menu-header"
                    backgroundColor="transparent"
                    padding={0}
                    flexDirection="column"
                    alignItems="center"
                    gap={12}
                    canvas
                >
                    <Element is={Heading} id="menu-title" text="Our Menu" level={2} textAlign="center" color="var(--section-text)" />
                    <Element is={Text} id="menu-subtitle" text="Crafted with passion, served with love" fontSize={18} textAlign="center" color="var(--section-text-muted)" />
                </Element>

                <Element is={Spacer} id="menu-spacer" height={48} />

                {/* Starters Category */}
                <Element is={Container} id="menu-starters" backgroundColor="transparent" padding={0} flexDirection="column" gap={16} canvas>
                    <Element is={Text} id="starters-title" text="— Starters —" fontSize={20} fontWeight="bold" textAlign="center" color={accentColor} />

                    <Element is={Container} id="starter-1" backgroundColor="transparent" padding={0} flexDirection="row" justifyContent="space-between" alignItems="flex-start" canvas>
                        <Element is={Container} id="starter-1-info" backgroundColor="transparent" padding={0} flexDirection="column" gap={4} canvas>
                            <Element is={Text} id="starter-1-name" text="Bruschetta" fontSize={16} fontWeight="600" color="var(--section-text)" />
                            <Element is={Text} id="starter-1-desc" text="Toasted bread with tomatoes and basil" fontSize={14} color="var(--section-text-muted)" />
                        </Element>
                        <Element is={Text} id="starter-1-price" text="$12" fontSize={18} fontWeight="bold" color={accentColor} />
                    </Element>

                    <Element is={Container} id="starter-2" backgroundColor="transparent" padding={0} flexDirection="row" justifyContent="space-between" alignItems="flex-start" canvas>
                        <Element is={Container} id="starter-2-info" backgroundColor="transparent" padding={0} flexDirection="column" gap={4} canvas>
                            <Element is={Text} id="starter-2-name" text="Soup of the Day" fontSize={16} fontWeight="600" color="var(--section-text)" />
                            <Element is={Text} id="starter-2-desc" text="Ask your server for today's selection" fontSize={14} color="var(--section-text-muted)" />
                        </Element>
                        <Element is={Text} id="starter-2-price" text="$8" fontSize={18} fontWeight="bold" color={accentColor} />
                    </Element>
                </Element>

                <Element is={Spacer} id="menu-spacer-2" height={32} />

                {/* Main Course Category */}
                <Element is={Container} id="menu-mains" backgroundColor="transparent" padding={0} flexDirection="column" gap={16} canvas>
                    <Element is={Text} id="mains-title" text="— Main Course —" fontSize={20} fontWeight="bold" textAlign="center" color={accentColor} />

                    <Element is={Container} id="main-1" backgroundColor="transparent" padding={0} flexDirection="row" justifyContent="space-between" alignItems="flex-start" canvas>
                        <Element is={Container} id="main-1-info" backgroundColor="transparent" padding={0} flexDirection="column" gap={4} canvas>
                            <Element is={Text} id="main-1-name" text="Grilled Salmon" fontSize={16} fontWeight="600" color="var(--section-text)" />
                            <Element is={Text} id="main-1-desc" text="Fresh Atlantic salmon with herb butter" fontSize={14} color="var(--section-text-muted)" />
                        </Element>
                        <Element is={Text} id="main-1-price" text="$28" fontSize={18} fontWeight="bold" color={accentColor} />
                    </Element>

                    <Element is={Container} id="main-2" backgroundColor="transparent" padding={0} flexDirection="row" justifyContent="space-between" alignItems="flex-start" canvas>
                        <Element is={Container} id="main-2-info" backgroundColor="transparent" padding={0} flexDirection="column" gap={4} canvas>
                            <Element is={Text} id="main-2-name" text="Ribeye Steak" fontSize={16} fontWeight="600" color="var(--section-text)" />
                            <Element is={Text} id="main-2-desc" text="12oz prime cut with garlic mash" fontSize={14} color="var(--section-text-muted)" />
                        </Element>
                        <Element is={Text} id="main-2-price" text="$35" fontSize={18} fontWeight="bold" color={accentColor} />
                    </Element>
                </Element>

                <Element is={Spacer} id="menu-spacer-3" height={32} />

                {/* Desserts Category */}
                <Element is={Container} id="menu-desserts" backgroundColor="transparent" padding={0} flexDirection="column" gap={16} canvas>
                    <Element is={Text} id="desserts-title" text="— Desserts —" fontSize={20} fontWeight="bold" textAlign="center" color={accentColor} />

                    <Element is={Container} id="dessert-1" backgroundColor="transparent" padding={0} flexDirection="row" justifyContent="space-between" alignItems="flex-start" canvas>
                        <Element is={Container} id="dessert-1-info" backgroundColor="transparent" padding={0} flexDirection="column" gap={4} canvas>
                            <Element is={Text} id="dessert-1-name" text="Tiramisu" fontSize={16} fontWeight="600" color="var(--section-text)" />
                            <Element is={Text} id="dessert-1-desc" text="Classic Italian dessert" fontSize={14} color="var(--section-text-muted)" />
                        </Element>
                        <Element is={Text} id="dessert-1-price" text="$10" fontSize={18} fontWeight="bold" color={accentColor} />
                    </Element>

                    <Element is={Container} id="dessert-2" backgroundColor="transparent" padding={0} flexDirection="row" justifyContent="space-between" alignItems="flex-start" canvas>
                        <Element is={Container} id="dessert-2-info" backgroundColor="transparent" padding={0} flexDirection="column" gap={4} canvas>
                            <Element is={Text} id="dessert-2-name" text="Chocolate Lava Cake" fontSize={16} fontWeight="600" color="var(--section-text)" />
                            <Element is={Text} id="dessert-2-desc" text="Warm cake with vanilla ice cream" fontSize={14} color="var(--section-text-muted)" />
                        </Element>
                        <Element is={Text} id="dessert-2-price" text="$12" fontSize={18} fontWeight="bold" color={accentColor} />
                    </Element>
                </Element>
            </div>
        </section>
    );
};

MenuSection.craft = {
    displayName: "Menu",
    props: {
        backgroundColor: "var(--section-bg)",
        accentColor: "#c9a55c",
    },
    related: {
        settings: createUniversalSettings(propMeta),
    },
};
