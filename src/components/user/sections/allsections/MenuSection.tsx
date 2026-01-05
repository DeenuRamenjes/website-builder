"use client";

import React, { useCallback } from "react";
import { useNode, Element } from "@craftjs/core";
import { Container } from "../../Container";
import { Heading } from "../../Heading";
import { Text } from "../../Text";
import { DynamicItemsGrid } from "../../DynamicCard";
import { createUniversalSettings, commonPropMeta, PropMetaMap, PROP_GROUPS } from "../../../editor/settings";
import { useAnimation, UseAnimationProps } from "../../../../hooks/useAnimation";

interface MenuItem { name: string; description: string; price: string; }
interface MenuCategory { title: string; items: MenuItem[]; }

interface MenuSectionProps {
    backgroundColor?: string;
    paddingTop?: number;
    paddingBottom?: number;
    containerWidth?: number;
    accentColor?: string;
    categoryGap?: number;
    itemGap?: number;
    itemNameColor?: string;
    itemNameSize?: number;
    itemDescColor?: string;
    priceColor?: string;
    priceSize?: number;
    categories?: MenuCategory[];
}

interface FullMenuSectionProps extends MenuSectionProps, UseAnimationProps { }

const propMeta: PropMetaMap = {
    backgroundColor: { type: 'color', label: 'Background Color', group: PROP_GROUPS.COLORS },
    paddingTop: { type: 'range', label: 'Padding Top', group: PROP_GROUPS.LAYOUT, min: 0, max: 200, step: 4 },
    paddingBottom: { type: 'range', label: 'Padding Bottom', group: PROP_GROUPS.LAYOUT, min: 0, max: 200, step: 4 },
    containerWidth: { type: 'range', label: 'Container Width', group: PROP_GROUPS.LAYOUT, min: 400, max: 1200, step: 10 },
    accentColor: { type: 'color', label: 'Accent Color', group: PROP_GROUPS.COLORS },
    categoryGap: { type: 'range', label: 'Category Gap', group: PROP_GROUPS.LAYOUT, min: 16, max: 64, step: 4 },
    itemGap: { type: 'range', label: 'Item Gap', group: PROP_GROUPS.LAYOUT, min: 8, max: 32, step: 4 },
    itemNameColor: { type: 'color', label: 'Item Name Color', group: PROP_GROUPS.TYPOGRAPHY },
    itemNameSize: { type: 'range', label: 'Item Name Size', group: PROP_GROUPS.TYPOGRAPHY, min: 14, max: 24, step: 1 },
    itemDescColor: { type: 'color', label: 'Item Description Color', group: PROP_GROUPS.TYPOGRAPHY },
    priceColor: { type: 'color', label: 'Price Color', group: PROP_GROUPS.TYPOGRAPHY },
    priceSize: { type: 'range', label: 'Price Size', group: PROP_GROUPS.TYPOGRAPHY, min: 14, max: 24, step: 1 },
    categories: {
        type: 'array', label: 'Menu Categories', group: PROP_GROUPS.ITEMS,
        arrayItemSchema: {
            title: { type: 'text', label: 'Category Title' },
            items: { type: 'array', label: 'Items', arrayItemSchema: { name: { type: 'text', label: 'Item Name' }, description: { type: 'text', label: 'Description' }, price: { type: 'text', label: 'Price' } } }
        }
    },
    ...commonPropMeta.animationProps,
};

const defaultProps = {
    backgroundColor: "var(--section-bg)",
    paddingTop: 80,
    paddingBottom: 80,
    containerWidth: 896,
    accentColor: "#c9a55c",
    categoryGap: 32,
    itemGap: 16,
    itemNameColor: "var(--section-text)",
    itemNameSize: 16,
    itemDescColor: "var(--section-text-muted)",
    priceColor: "#c9a55c",
    priceSize: 18,
    categories: [
        { title: "Starters", items: [{ name: "Bruschetta", description: "Toasted bread with tomatoes and basil", price: "$12" }, { name: "Soup of the Day", description: "Ask your server for today's selection", price: "$8" }] },
        { title: "Main Course", items: [{ name: "Grilled Salmon", description: "Fresh Atlantic salmon with herb butter", price: "$28" }, { name: "Ribeye Steak", description: "12oz prime cut with garlic mash", price: "$35" }] },
        { title: "Desserts", items: [{ name: "Tiramisu", description: "Classic Italian dessert", price: "$10" }, { name: "Chocolate Lava Cake", description: "Warm cake with vanilla ice cream", price: "$12" }] }
    ],
};

export const MenuSection = ({ ...animationProps }: Partial<FullMenuSectionProps>) => {
    const {
        connectors: { connect, drag },
        backgroundColor, paddingTop, paddingBottom, containerWidth, accentColor, categoryGap, itemGap, itemNameColor, itemNameSize, itemDescColor, priceColor, priceSize, categories,
        actions: { setProp },
    } = useNode((node) => ({
        backgroundColor: node.data.props.backgroundColor ?? defaultProps.backgroundColor,
        paddingTop: node.data.props.paddingTop ?? defaultProps.paddingTop,
        paddingBottom: node.data.props.paddingBottom ?? defaultProps.paddingBottom,
        containerWidth: node.data.props.containerWidth ?? defaultProps.containerWidth,
        accentColor: node.data.props.accentColor ?? defaultProps.accentColor,
        categoryGap: node.data.props.categoryGap ?? defaultProps.categoryGap,
        itemGap: node.data.props.itemGap ?? defaultProps.itemGap,
        itemNameColor: node.data.props.itemNameColor ?? defaultProps.itemNameColor,
        itemNameSize: node.data.props.itemNameSize ?? defaultProps.itemNameSize,
        itemDescColor: node.data.props.itemDescColor ?? defaultProps.itemDescColor,
        priceColor: node.data.props.priceColor ?? defaultProps.priceColor,
        priceSize: node.data.props.priceSize ?? defaultProps.priceSize,
        categories: node.data.props.categories ?? defaultProps.categories,
    }));

    const { elementRef, animationStyles, animationClassName } = useAnimation(animationProps);
    const nodeRef = useCallback((node: HTMLElement | null) => { if (node) connect(drag(node)); }, [connect, drag]);
    const handleClick = (index: number) => { setProp((props: Record<string, unknown>) => { props.selectedItemIndex = index; }); };

    return (
        <section ref={(node) => { nodeRef(node); elementRef.current = node; }} className={animationClassName}
            style={{ backgroundColor, paddingTop: `${paddingTop}px`, paddingBottom: `${paddingBottom}px`, paddingLeft: '32px', paddingRight: '32px', ...animationStyles }}>
            <div style={{ maxWidth: `${containerWidth}px` }} className="mx-auto">
                <Element is={Container} id="menu-header" backgroundColor="transparent" padding={0} flexDirection="column" alignItems="center" gap={12} canvas>
                    <Element is={Heading} id="menu-title" text="Our Menu" level={2} textAlign="center" color="var(--section-text)" />
                    <Element is={Text} id="menu-subtitle" text="Crafted with passion, served with love" fontSize={18} textAlign="center" color="var(--section-text-muted)" />
                </Element>
                <DynamicItemsGrid gap={categoryGap}>
                    {categories.map((category: MenuCategory, catIndex: number) => (
                        <div key={catIndex} onClick={() => handleClick(catIndex)} style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: `${itemGap}px`, cursor: 'pointer' }}>
                            <p style={{ fontSize: '20px', fontWeight: 'bold', textAlign: 'center', color: accentColor, margin: 0 }}>— {category.title} —</p>
                            {category.items.map((item, itemIndex) => (
                                <div key={itemIndex} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                                        <span style={{ fontSize: `${itemNameSize}px`, fontWeight: 600, color: itemNameColor }}>{item.name}</span>
                                        <span style={{ fontSize: '14px', color: itemDescColor }}>{item.description}</span>
                                    </div>
                                    <span style={{ fontSize: `${priceSize}px`, fontWeight: 'bold', color: priceColor }}>{item.price}</span>
                                </div>
                            ))}
                        </div>
                    ))}
                </DynamicItemsGrid>
            </div>
        </section>
    );
};

MenuSection.craft = { displayName: "Menu", props: defaultProps, related: { settings: createUniversalSettings(propMeta) } };
