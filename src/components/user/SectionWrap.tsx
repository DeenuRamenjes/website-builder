"use client";

import React, { useCallback } from "react";
import { useNode } from "@craftjs/core";
import { createUniversalSettings, commonPropMeta, PROP_GROUPS } from "../editor/settings";
import { useAnimation, UseAnimationProps } from "../../hooks/useAnimation";

interface SectionProps {
    backgroundColor: string;
    paddingTop: number;
    paddingBottom: number;
    paddingX: number;
    maxWidth: number;
    borderRadius: number;
    borderWidth: number;
    borderColor: string;
    shadow: "none" | "sm" | "md" | "lg" | "xl";
}

interface FullSectionProps extends SectionProps, UseAnimationProps { }

export const SectionWrap = ({
    backgroundColor = "var(--section-bg)",
    paddingTop = 80,
    paddingBottom = 80,
    paddingX = 32,
    maxWidth = 1152,
    borderRadius = 0,
    borderWidth = 0,
    borderColor = "#ffffff",
    shadow = "none",
    children,
    ...animationProps
}: Partial<FullSectionProps> & { children?: React.ReactNode }) => {
    const {
        connectors: { connect, drag },
        selected,
    } = useNode((state) => ({
        selected: state.events.selected,
    }));

    const { elementRef, animationStyles, animationClassName } = useAnimation(animationProps);

    const ref = useCallback(
        (node: HTMLElement | null) => {
            if (node) {
                connect(drag(node));
            }
        },
        [connect, drag]
    );

    const shadowClasses = {
        none: "",
        sm: "shadow-sm",
        md: "shadow-md",
        lg: "shadow-lg",
        xl: "shadow-xl",
    };

    return (
        <section
            ref={(node) => {
                ref(node);
                elementRef.current = node;
            }}
            className={`transition-all duration-200 craft-node ${animationClassName} ${shadowClasses[shadow]} ${selected ? "ring-2 ring-violet-500 ring-offset-2" : ""}`}
            style={{
                backgroundColor,
                paddingTop: `${paddingTop}px`,
                paddingBottom: `${paddingBottom}px`,
                paddingLeft: `${paddingX}px`,
                paddingRight: `${paddingX}px`,
                borderRadius: `${borderRadius}px`,
                border: borderWidth ? `${borderWidth}px solid ${borderColor}` : "none",
                ...animationStyles
            }}
        >
            <div style={{ maxWidth: `${maxWidth}px` }} className="mx-auto">
                {children}
            </div>
        </section>
    );
};

const propMeta = {
    backgroundColor: commonPropMeta.backgroundColor,
    paddingTop: {
        type: 'range' as const,
        label: 'Padding Top',
        group: PROP_GROUPS.LAYOUT,
        min: 0,
        max: 200,
        step: 4,
    },
    paddingBottom: {
        type: 'range' as const,
        label: 'Padding Bottom',
        group: PROP_GROUPS.LAYOUT,
        min: 0,
        max: 200,
        step: 4,
    },
    paddingX: {
        type: 'range' as const,
        label: 'Horizontal Padding',
        group: PROP_GROUPS.LAYOUT,
        min: 0,
        max: 100,
        step: 4,
    },
    maxWidth: {
        type: 'range' as const,
        label: 'Max Width',
        group: PROP_GROUPS.LAYOUT,
        min: 600,
        max: 1600,
        step: 10,
    },
    borderRadius: commonPropMeta.borderRadius,
    shadow: commonPropMeta.shadow,
    borderWidth: {
        type: 'range' as const,
        label: 'Border Width',
        group: PROP_GROUPS.STYLE,
        min: 0,
        max: 10,
        step: 1,
    },
    borderColor: {
        type: 'color' as const,
        label: 'Border Color',
        group: PROP_GROUPS.STYLE,
        condition: (props: any) => props.borderWidth > 0,
    },
    ...commonPropMeta.animationProps,
};

SectionWrap.craft = {
    props: {
        backgroundColor: "var(--section-bg)",
        paddingTop: 80,
        paddingBottom: 80,
        paddingX: 32,
        maxWidth: 1152,
        borderRadius: 0,
        borderWidth: 0,
        borderColor: "#ffffff",
        shadow: "none",
    },
    related: {
        settings: createUniversalSettings(propMeta),
    },
    displayName: "Section",
};
