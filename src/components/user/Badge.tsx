"use client";

import React, { useCallback } from "react";
import { useNode } from "@craftjs/core";
import { createUniversalSettings, commonPropMeta, PROP_GROUPS } from "../editor/settings";
import { useAnimation, UseAnimationProps } from "../../hooks/useAnimation";

interface BadgeProps {
    text: string;
    backgroundColor: string;
    textColor: string;
    size: "sm" | "md" | "lg";
    rounded: boolean;
}

interface FullBadgeProps extends BadgeProps, UseAnimationProps { }

export const Badge = ({
    text = "Badge",
    backgroundColor = "#7c3aed",
    textColor = "#ffffff",
    size = "md",
    rounded = true,
    ...animationProps
}: Partial<FullBadgeProps>) => {
    const {
        connectors: { connect, drag },
        selected,
    } = useNode((state) => ({
        selected: state.events.selected,
    }));

    const { elementRef, animationStyles, animationClassName } = useAnimation(animationProps);

    const ref = useCallback(
        (node: HTMLSpanElement | null) => {
            if (node) {
                connect(drag(node));
            }
        },
        [connect, drag]
    );

    const sizeClasses = {
        sm: "px-2 py-0.5 text-xs",
        md: "px-2.5 py-1 text-sm",
        lg: "px-3 py-1.5 text-base",
    };

    return (
        <span
            ref={(node) => {
                ref(node);
                elementRef.current = node;
            }}
            className={`inline-flex items-center font-medium transition-all duration-200 craft-node ${animationClassName} ${sizeClasses[size]
                } ${rounded ? "rounded-full" : "rounded-md"} ${selected ? "ring-2 ring-violet-500 ring-offset-2" : ""
                }`}
            style={{
                backgroundColor,
                color: textColor,
                ...animationStyles
            }}
        >
            {text}
        </span>
    );
};

const propMeta = {
    text: commonPropMeta.text,
    size: {
        type: 'select' as const,
        label: 'Size',
        group: PROP_GROUPS.STYLE,
        options: [
            { label: 'Small', value: 'sm' },
            { label: 'Medium', value: 'md' },
            { label: 'Large', value: 'lg' },
        ],
    },
    backgroundColor: commonPropMeta.backgroundColor,
    textColor: commonPropMeta.textColor,
    rounded: {
        type: 'toggle' as const,
        label: 'Fully Rounded',
        group: PROP_GROUPS.STYLE,
    },
    ...commonPropMeta.animationProps,
};

Badge.craft = {
    props: {
        text: "Badge",
        backgroundColor: "#7c3aed",
        textColor: "#ffffff",
        size: "md",
        rounded: true,
    },
    related: {
        settings: createUniversalSettings(propMeta),
    },
    displayName: "Badge",
};
