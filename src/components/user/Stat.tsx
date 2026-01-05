"use client";

import React, { useCallback } from "react";
import { useNode } from "@craftjs/core";
import { createUniversalSettings, commonPropMeta, PROP_GROUPS } from "../editor/settings";
import { useAnimation, UseAnimationProps } from "../../hooks/useAnimation";

interface StatProps {
    value: string;
    label: string;
    valueColor: string;
    labelColor: string;
    valueSize: number;
    labelSize: number;
    alignment: "left" | "center" | "right";
    backgroundColor: string;
    padding: number;
    borderRadius: number;
}

interface FullStatProps extends StatProps, UseAnimationProps { }

export const Stat = ({
    value = "100+",
    label = "Projects",
    valueColor = "#7c3aed",
    labelColor = "var(--section-text-muted)",
    valueSize = 36,
    labelSize = 14,
    alignment = "center",
    backgroundColor = "transparent",
    padding = 16,
    borderRadius = 12,
    ...animationProps
}: Partial<FullStatProps>) => {
    const {
        connectors: { connect, drag },
        selected,
    } = useNode((state) => ({
        selected: state.events.selected,
    }));

    const { elementRef, animationStyles, animationClassName } = useAnimation(animationProps);

    const ref = useCallback(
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
                ref(node);
                elementRef.current = node;
            }}
            className={`transition-all duration-200 craft-node ${animationClassName} ${selected ? "ring-2 ring-violet-500 ring-offset-2" : ""
                }`}
            style={{
                textAlign: alignment,
                backgroundColor,
                padding,
                borderRadius,
                ...animationStyles
            }}
        >
            <div
                className="font-bold"
                style={{ fontSize: valueSize, color: valueColor }}
            >
                {value}
            </div>
            <div
                style={{ fontSize: labelSize, color: labelColor }}
            >
                {label}
            </div>
        </div>
    );
};

const propMeta = {
    value: {
        type: 'text' as const,
        label: 'Value',
        group: PROP_GROUPS.CONTENT,
    },
    label: {
        type: 'text' as const,
        label: 'Label',
        group: PROP_GROUPS.CONTENT,
    },
    valueSize: {
        type: 'range' as const,
        label: 'Value Size',
        group: PROP_GROUPS.TYPOGRAPHY,
        min: 16,
        max: 80,
    },
    labelSize: {
        type: 'range' as const,
        label: 'Label Size',
        group: PROP_GROUPS.TYPOGRAPHY,
        min: 10,
        max: 30,
    },
    valueColor: {
        type: 'color' as const,
        label: 'Value Color',
        group: PROP_GROUPS.COLORS,
    },
    labelColor: {
        type: 'color' as const,
        label: 'Label Color',
        group: PROP_GROUPS.COLORS,
    },
    alignment: {
        type: 'select' as const,
        label: 'Alignment',
        group: PROP_GROUPS.STYLE,
        options: [
            { label: 'Left', value: 'left' },
            { label: 'Center', value: 'center' },
            { label: 'Right', value: 'right' },
        ],
    },
    backgroundColor: commonPropMeta.backgroundColor,
    padding: commonPropMeta.padding,
    borderRadius: commonPropMeta.borderRadius,
    ...commonPropMeta.animationProps,
};

Stat.craft = {
    props: {
        value: "100+",
        label: "Projects",
        valueColor: "#7c3aed",
        labelColor: "var(--section-text-muted)",
        valueSize: 36,
        labelSize: 14,
        alignment: "center",
        backgroundColor: "transparent",
        padding: 16,
        borderRadius: 12,
    },
    related: {
        settings: createUniversalSettings(propMeta),
    },
    displayName: "Stat",
};
