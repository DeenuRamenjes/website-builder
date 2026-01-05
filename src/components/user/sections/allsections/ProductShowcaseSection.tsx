"use client";

import React, { useCallback } from "react";
import { useNode, Element } from "@craftjs/core";
import { Container } from "../../Container";
import { Heading } from "../../Heading";
import { Text } from "../../Text";
import { Badge } from "../../Badge";
import { Image } from "../../Image";
import { Spacer } from "../../Spacer";
import { createUniversalSettings, PropMetaMap, PROP_GROUPS } from "../../../editor/settings";

interface ProductShowcaseSectionProps {
    backgroundColor?: string;
    cardBgColor?: string;
    accentColor?: string;
}

const propMeta: PropMetaMap = {
    backgroundColor: { type: 'color', label: 'Background Color', group: PROP_GROUPS.COLORS },
    cardBgColor: { type: 'color', label: 'Card Background', group: PROP_GROUPS.COLORS },
    accentColor: { type: 'color', label: 'Accent Color', group: PROP_GROUPS.COLORS },
};

export const ProductShowcaseSection = ({
    backgroundColor = "var(--section-bg)",
    cardBgColor = "var(--section-card-bg)",
    accentColor = "#7c3aed",
}: ProductShowcaseSectionProps) => {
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
                    id="products-header"
                    backgroundColor="transparent"
                    padding={0}
                    flexDirection="column"
                    alignItems="center"
                    gap={12}
                    canvas
                >
                    <Element is={Heading} id="products-title" text="Featured Products" level={2} textAlign="center" color="var(--section-text)" />
                    <Element is={Text} id="products-subtitle" text="Discover our bestselling items" fontSize={18} textAlign="center" color="var(--section-text-muted)" />
                </Element>

                <Element is={Spacer} id="products-spacer" height={48} />

                <Element
                    is={Container}
                    id="products-grid"
                    backgroundColor="transparent"
                    padding={0}
                    flexDirection="row"
                    justifyContent="center"
                    gap={24}
                    canvas
                >
                    {/* Product 1 */}
                    <Element is={Container} id="product-1" backgroundColor={cardBgColor} padding={0} borderRadius={16} flexDirection="column" gap={0} canvas>
                        <Element is={Container} id="product-1-img-wrapper" backgroundColor="transparent" padding={16} flexDirection="column" alignItems="center" canvas>
                            <Element is={Badge} id="product-1-badge" text="New" backgroundColor={accentColor} textColor="#ffffff" />
                            <Element is={Image} id="product-1-img" src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300" width="150px" height="150px" borderRadius={8} />
                        </Element>
                        <Element is={Container} id="product-1-info" backgroundColor="transparent" padding={16} flexDirection="column" gap={4} canvas>
                            <Element is={Text} id="product-1-name" text="Pro Headphones" fontSize={16} fontWeight="600" color="var(--section-text)" />
                            <Element is={Text} id="product-1-price" text="$299" fontSize={18} fontWeight="bold" color={accentColor} />
                        </Element>
                    </Element>

                    {/* Product 2 */}
                    <Element is={Container} id="product-2" backgroundColor={cardBgColor} padding={0} borderRadius={16} flexDirection="column" gap={0} canvas>
                        <Element is={Container} id="product-2-img-wrapper" backgroundColor="transparent" padding={16} flexDirection="column" alignItems="center" canvas>
                            <Element is={Badge} id="product-2-badge" text="Sale" backgroundColor="#ef4444" textColor="#ffffff" />
                            <Element is={Image} id="product-2-img" src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300" width="150px" height="150px" borderRadius={8} />
                        </Element>
                        <Element is={Container} id="product-2-info" backgroundColor="transparent" padding={16} flexDirection="column" gap={4} canvas>
                            <Element is={Text} id="product-2-name" text="Smart Watch" fontSize={16} fontWeight="600" color="var(--section-text)" />
                            <Element is={Text} id="product-2-price" text="$199" fontSize={18} fontWeight="bold" color={accentColor} />
                        </Element>
                    </Element>

                    {/* Product 3 */}
                    <Element is={Container} id="product-3" backgroundColor={cardBgColor} padding={0} borderRadius={16} flexDirection="column" gap={0} canvas>
                        <Element is={Container} id="product-3-img-wrapper" backgroundColor="transparent" padding={16} flexDirection="column" alignItems="center" canvas>
                            <Element is={Image} id="product-3-img" src="https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?w=300" width="150px" height="150px" borderRadius={8} />
                        </Element>
                        <Element is={Container} id="product-3-info" backgroundColor="transparent" padding={16} flexDirection="column" gap={4} canvas>
                            <Element is={Text} id="product-3-name" text="Wireless Earbuds" fontSize={16} fontWeight="600" color="var(--section-text)" />
                            <Element is={Text} id="product-3-price" text="$149" fontSize={18} fontWeight="bold" color={accentColor} />
                        </Element>
                    </Element>

                    {/* Product 4 */}
                    <Element is={Container} id="product-4" backgroundColor={cardBgColor} padding={0} borderRadius={16} flexDirection="column" gap={0} canvas>
                        <Element is={Container} id="product-4-img-wrapper" backgroundColor="transparent" padding={16} flexDirection="column" alignItems="center" canvas>
                            <Element is={Badge} id="product-4-badge" text="Popular" backgroundColor="#22c55e" textColor="#ffffff" />
                            <Element is={Image} id="product-4-img" src="https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=300" width="150px" height="150px" borderRadius={8} />
                        </Element>
                        <Element is={Container} id="product-4-info" backgroundColor="transparent" padding={16} flexDirection="column" gap={4} canvas>
                            <Element is={Text} id="product-4-name" text="Portable Speaker" fontSize={16} fontWeight="600" color="var(--section-text)" />
                            <Element is={Text} id="product-4-price" text="$89" fontSize={18} fontWeight="bold" color={accentColor} />
                        </Element>
                    </Element>
                </Element>
            </div>
        </section>
    );
};

ProductShowcaseSection.craft = {
    displayName: "Products",
    props: {
        backgroundColor: "var(--section-bg)",
        cardBgColor: "var(--section-card-bg)",
        accentColor: "#7c3aed",
    },
    related: {
        settings: createUniversalSettings(propMeta),
    },
};
