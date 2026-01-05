"use client";

import React, { useCallback } from "react";
import { useNode } from "@craftjs/core";

/**
 * Hook that subscribes to ALL props from a Craft.js node.
 * This ensures the component re-renders when ANY prop changes via setProp.
 * 
 * Usage:
 * const { props, connectors, actions, nodeId } = useSectionProps(defaultProps);
 */
export function useSectionProps<T extends Record<string, unknown>>(defaultProps: T) {
    const result = useNode((node) => {
        // Merge node props with defaults, node props take precedence
        const mergedProps = { ...defaultProps } as T;

        if (node.data.props) {
            Object.keys(node.data.props).forEach((key) => {
                const value = node.data.props[key];
                if (value !== undefined) {
                    (mergedProps as Record<string, unknown>)[key] = value;
                }
            });
        }

        return {
            nodeId: node.id,
            props: mergedProps,
        };
    });

    return {
        props: result.props,
        nodeId: result.nodeId,
        connectors: result.connectors,
        actions: result.actions,
    };
}

/**
 * Creates a node ref callback for Craft.js connectors
 */
export function useNodeRef(connect: (node: HTMLElement) => HTMLElement, drag: (node: HTMLElement) => HTMLElement) {
    return useCallback(
        (node: HTMLElement | null) => {
            if (node) connect(drag(node));
        },
        [connect, drag]
    );
}

/**
 * Common card style prop defaults
 */
export const defaultCardStyleProps = {
    cardBgColor: "var(--section-card-bg)",
    cardPadding: 32,
    cardBorderRadius: 16,
    cardBorder: "none",
    cardShadow: "none",
    cardGap: 16,
};

/**
 * Common text style prop defaults
 */
export const defaultTextStyleProps = {
    primaryTextColor: "var(--section-text)",
    primaryTextSize: 16,
    secondaryTextColor: "var(--section-text-muted)",
    secondaryTextSize: 14,
    accentColor: "#7c3aed",
};

/**
 * All default style props combined
 */
export const defaultItemStyleProps = {
    ...defaultCardStyleProps,
    ...defaultTextStyleProps,
};
