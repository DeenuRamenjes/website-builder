"use client";

import React, { useCallback } from "react";
import { useNode, Element } from "@craftjs/core";
import { createUniversalSettings, commonPropMeta, PROP_GROUPS } from "../editor/settings";
import { useAnimation, UseAnimationProps } from "../../hooks/useAnimation";

interface ContainerProps {
    backgroundColor: string;
    padding: number;
    borderRadius: number;
    flexDirection: "row" | "column";
    justifyContent: "flex-start" | "center" | "flex-end" | "space-between" | "space-around";
    alignItems: "flex-start" | "center" | "flex-end" | "stretch" | "baseline";
    gap: number;
    minHeight: number;
    border: string;
    boxShadow: string;
    width: string;
    flexWrap: "nowrap" | "wrap" | "wrap-reverse";
    style?: React.CSSProperties;
    children?: React.ReactNode;
}

interface FullContainerProps extends ContainerProps, UseAnimationProps { }

export const Container = ({
    backgroundColor = "transparent",
    padding = 20,
    borderRadius = 8,
    flexDirection = "column",
    justifyContent = "flex-start",
    alignItems = "stretch",
    gap = 10,
    minHeight = 100,
    border = "none",
    boxShadow = "none",
    width = "auto",
    flexWrap = "nowrap",
    style = {},
    children,
    ...animationProps
}: Partial<FullContainerProps>) => {
    const {
        connectors: { connect, drag },
        selected,
    } = useNode((state) => ({
        selected: state.events.selected,
    }));

    const { elementRef, animationStyles, animationClassName } = useAnimation(animationProps);

    const nodeRef = useCallback(
        (node: HTMLDivElement | null) => {
            if (node) {
                connect(drag(node));
            }
        },
        [connect, drag]
    );

    return (
        <div
            ref={(node) => {
                nodeRef(node);
                elementRef.current = node;
            }}
            className={`transition-all duration-200 craft-node ${animationClassName} ${selected ? "outline outline-2 outline-violet-500 outline-offset-2" : ""
                }`}
            style={{
                backgroundColor,
                padding: `${padding}px`,
                borderRadius: `${borderRadius}px`,
                display: "flex",
                flexDirection,
                justifyContent,
                alignItems,
                gap: `${gap}px`,
                minHeight: `${minHeight}px`,
                border,
                boxShadow,
                width,
                flexWrap,
                ...style,
                ...animationStyles
            }}
        >
            {children}
        </div>
    );
};

// Wrapper component for creating a droppable container
export const ContainerDroppable = (props: Partial<ContainerProps>) => {
    return (
        <Element id="container-canvas" is={Container} canvas {...props}>
            {props.children}
        </Element>
    );
};

const propMeta = {
    backgroundColor: commonPropMeta.backgroundColor,
    padding: commonPropMeta.padding,
    borderRadius: commonPropMeta.borderRadius,
    flexDirection: {
        type: 'select' as const,
        label: 'Direction',
        group: PROP_GROUPS.LAYOUT,
        options: [
            { label: 'Column', value: 'column' },
            { label: 'Row', value: 'row' },
        ],
    },
    justifyContent: {
        type: 'select' as const,
        label: 'Justify Content',
        group: PROP_GROUPS.LAYOUT,
        options: [
            { label: 'Start', value: 'flex-start' },
            { label: 'Center', value: 'center' },
            { label: 'End', value: 'flex-end' },
            { label: 'Space Between', value: 'space-between' },
            { label: 'Space Around', value: 'space-around' },
        ],
    },
    alignItems: {
        type: 'select' as const,
        label: 'Align Items',
        group: PROP_GROUPS.LAYOUT,
        options: [
            { label: 'Start', value: 'flex-start' },
            { label: 'Center', value: 'center' },
            { label: 'End', value: 'flex-end' },
            { label: 'Stretch', value: 'stretch' },
            { label: 'Baseline', value: 'baseline' },
        ],
    },
    gap: commonPropMeta.gap,
    minHeight: commonPropMeta.minHeight,
    ...commonPropMeta.animationProps,
};

Container.craft = {
    props: {
        backgroundColor: "transparent",
        padding: 20,
        borderRadius: 8,
        flexDirection: "column",
        justifyContent: "flex-start",
        alignItems: "stretch",
        gap: 10,
        minHeight: 100,
        border: "none",
        boxShadow: "none",
    },
    related: {
        settings: createUniversalSettings(propMeta),
    },
    displayName: "Container",
};
