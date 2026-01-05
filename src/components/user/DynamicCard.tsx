"use client";

import React from "react";

/**
 * Props for the DynamicCard component
 */
interface DynamicCardProps {
    index: number;
    onClick?: (e: React.MouseEvent, index: number) => void;
    // Card styling
    backgroundColor?: string;
    padding?: number;
    borderRadius?: number;
    border?: string;
    boxShadow?: string;
    gap?: number;
    // Layout
    flexDirection?: "row" | "column";
    alignItems?: string;
    justifyContent?: string;
    minWidth?: string;
    maxWidth?: string;
    flex?: string;
    // Children
    children: React.ReactNode;
}

/**
 * A reusable card component for array items.
 * Supports click-to-select, hover effects, and dynamic styling.
 * 
 * Usage:
 * {items.map((item, index) => (
 *   <DynamicCard
 *     key={index}
 *     index={index}
 *     onClick={handleCardClick}
 *     backgroundColor={cardBgColor}
 *     padding={cardPadding}
 *     borderRadius={cardBorderRadius}
 *     border={cardBorder}
 *     boxShadow={cardShadow}
 *   >
 *     {item content}
 *   </DynamicCard>
 * ))}
 */
export const DynamicCard: React.FC<DynamicCardProps> = ({
    index,
    onClick,
    backgroundColor = "var(--section-card-bg)",
    padding = 32,
    borderRadius = 16,
    border = "none",
    boxShadow = "none",
    gap = 16,
    flexDirection = "column",
    alignItems = "stretch",
    justifyContent = "flex-start",
    minWidth,
    maxWidth,
    flex,
    children,
}) => {
    const handleClick = (e: React.MouseEvent) => {
        if (onClick) {
            e.stopPropagation();
            onClick(e, index);
        }
    };

    return (
        <div
            onClick={handleClick}
            style={{
                backgroundColor,
                padding: `${padding}px`,
                borderRadius: `${borderRadius}px`,
                border,
                boxShadow,
                display: "flex",
                flexDirection,
                alignItems,
                justifyContent,
                gap: `${gap}px`,
                cursor: onClick ? "pointer" : "default",
                transition: "transform 0.2s, box-shadow 0.2s",
                minWidth,
                maxWidth,
                flex,
            }}
            onMouseEnter={(e) => {
                if (onClick) {
                    e.currentTarget.style.transform = "translateY(-2px)";
                    if (boxShadow === "none") {
                        e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.15)";
                    }
                }
            }}
            onMouseLeave={(e) => {
                if (onClick) {
                    e.currentTarget.style.transform = "translateY(0)";
                    e.currentTarget.style.boxShadow = boxShadow;
                }
            }}
        >
            {children}
        </div>
    );
};

/**
 * Props for DynamicItemsGrid component
 */
interface DynamicItemsGridProps {
    gap?: number;
    columns?: number;
    children: React.ReactNode;
}

/**
 * A grid container for array items.
 * Uses plain div to avoid Craft.js canvas interference.
 */
export const DynamicItemsGrid: React.FC<DynamicItemsGridProps> = ({
    gap = 24,
    columns,
    children,
}) => {
    return (
        <div
            style={{
                display: "flex",
                flexDirection: "row",
                justifyContent: "center",
                gap: `${gap}px`,
                flexWrap: "wrap",
                ...(columns && {
                    display: "grid",
                    gridTemplateColumns: `repeat(${columns}, 1fr)`,
                }),
            }}
        >
            {children}
        </div>
    );
};
