"use client";

import React, { useCallback } from "react";
import { useNode } from "@craftjs/core";
import { createUniversalSettings, commonPropMeta, PROP_GROUPS } from "../editor/settings";
import { useAnimation, UseAnimationProps } from "../../hooks/useAnimation";

interface SpacerProps {
    height: number;
}

interface FullSpacerProps extends SpacerProps, UseAnimationProps { }

export const Spacer = ({
    height = 40,
    ...animationProps
}: Partial<FullSpacerProps>) => {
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
            className={`w-full cursor-pointer transition-all duration-200 relative craft-node ${animationClassName} ${selected ? "outline outline-2 outline-violet-500 outline-offset-2" : ""
                }`}
            style={{
                height: `${height}px`,
                ...animationStyles
            }}
        >
            {selected && (
                <div className="absolute inset-0 flex items-center justify-center bg-violet-500/10 border border-dashed border-violet-500/50 rounded">
                    <span className="text-xs text-violet-400">{height}px</span>
                </div>
            )}
        </div>
    );
};

const propMeta = {
    height: {
        type: 'range' as const,
        label: 'Height',
        group: PROP_GROUPS.STYLE,
        min: 8,
        max: 200,
        step: 4,
    },
    ...commonPropMeta.animationProps,
};

Spacer.craft = {
    props: {
        height: 40,
    },
    related: {
        settings: createUniversalSettings(propMeta),
    },
    displayName: "Spacer",
};
