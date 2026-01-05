"use client";

import React, { useCallback } from "react";
import { useNode } from "@craftjs/core";
import { createUniversalSettings, commonPropMeta, PROP_GROUPS } from "../editor/settings";

interface EmojiProps {
    emoji: string;
    size: number;
    backgroundColor: string;
    padding: number;
    borderRadius: number;
}

export const Emoji = ({
    emoji = "🚀",
    size = 48,
    backgroundColor = "transparent",
    padding = 0,
    borderRadius = 0,
}: Partial<EmojiProps>) => {
    const {
        connectors: { connect, drag },
        selected,
    } = useNode((state) => ({
        selected: state.events.selected,
    }));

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
            ref={ref}
            className={`inline-flex items-center justify-center transition-all duration-200 craft-node ${selected ? "ring-2 ring-violet-500 ring-offset-2" : ""
                }`}
            style={{
                fontSize: size,
                backgroundColor,
                padding,
                borderRadius,
            }}
        >
            {emoji}
        </div>
    );
};

const propMeta = {
    emoji: {
        type: 'text' as const,
        label: 'Emoji',
        group: PROP_GROUPS.CONTENT,
    },
    size: {
        type: 'range' as const,
        label: 'Size',
        group: PROP_GROUPS.STYLE,
        min: 16,
        max: 128,
        step: 1,
    },
    backgroundColor: commonPropMeta.backgroundColor,
    padding: commonPropMeta.padding,
    borderRadius: commonPropMeta.borderRadius,
};

Emoji.craft = {
    props: {
        emoji: "🚀",
        size: 48,
        backgroundColor: "transparent",
        padding: 0,
        borderRadius: 0,
    },
    related: {
        settings: createUniversalSettings(propMeta),
    },
    displayName: "Emoji",
};
