"use client";

import React, { useCallback } from "react";
import { useNode } from "@craftjs/core";
import { createUniversalSettings, commonPropMeta, PROP_GROUPS } from "../editor/settings";
import { useAnimation, UseAnimationProps } from "../../hooks/useAnimation";

interface DividerProps {
    color: string;
    height: number;
    marginY: number;
}

interface FullDividerProps extends DividerProps, UseAnimationProps { }

export const Divider = ({
    color = "#3f3f46",
    height = 1,
    marginY = 20,
    ...animationProps
}: Partial<FullDividerProps>) => {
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
            className={`w-full cursor-pointer transition-all duration-200 craft-node ${animationClassName} ${selected ? "outline outline-2 outline-violet-500 outline-offset-2" : ""
                }`}
            style={{
                marginTop: `${marginY}px`,
                marginBottom: `${marginY}px`,
                ...animationStyles
            }}
        >
            <hr
                style={{
                    backgroundColor: color,
                    height: `${height}px`,
                    border: "none",
                }}
            />
        </div>
    );
};

const propMeta = {
    color: commonPropMeta.color,
    height: {
        type: 'range' as const,
        label: 'Height',
        group: PROP_GROUPS.STYLE,
        min: 1,
        max: 10,
        step: 1,
    },
    marginY: {
        type: 'range' as const,
        label: 'Vertical Margin',
        group: PROP_GROUPS.LAYOUT,
        min: 0,
        max: 100,
        step: 4,
    },
    ...commonPropMeta.animationProps,
};

Divider.craft = {
    props: {
        color: "#3f3f46",
        height: 1,
        marginY: 20,
    },
    related: {
        settings: createUniversalSettings(propMeta),
    },
    displayName: "Divider",
};
