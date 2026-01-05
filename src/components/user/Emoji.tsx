"use client";

import React, { useCallback } from "react";
import { useNode } from "@craftjs/core";
import { createUniversalSettings, commonPropMeta, PROP_GROUPS } from "../editor/settings";
import { useAnimation, UseAnimationProps } from "../../hooks/useAnimation";

interface EmojiProps {
    contentType: 'emoji' | 'image';
    emoji: string;
    src: string;
    alt: string;
    size: number;
    backgroundColor: string;
    padding: number;
    borderRadius: number;
    objectFit: "cover" | "contain" | "fill" | "none";
}

interface FullEmojiProps extends EmojiProps, UseAnimationProps { }

export const Emoji = ({
    contentType = 'emoji',
    emoji = "🚀",
    src = "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=200&auto=format&fit=crop&q=60",
    alt = "Icon",
    size = 48,
    backgroundColor = "transparent",
    padding = 0,
    borderRadius = 0,
    objectFit = "cover",
    ...animationProps
}: Partial<FullEmojiProps>) => {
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
            className={`inline-flex items-center justify-center transition-all duration-200 overflow-hidden craft-node ${animationClassName} ${selected ? "ring-2 ring-violet-500 ring-offset-2" : ""
                }`}
            style={{
                width: size,
                height: size,
                backgroundColor,
                padding: `${padding}px`,
                borderRadius: `${borderRadius}px`,
                ...animationStyles
            }}
        >
            {contentType === 'emoji' ? (
                <span style={{ fontSize: `${size - (padding * 2)}px`, lineHeight: 1 }}>{emoji}</span>
            ) : (
                <img
                    src={src}
                    alt={alt}
                    className="w-full h-full"
                    style={{ objectFit }}
                />
            )}
        </div>
    );
};

const propMeta = {
    contentType: {
        type: 'select' as const,
        label: 'Content Type',
        group: PROP_GROUPS.CONTENT,
        options: [
            { label: 'Emoji', value: 'emoji' },
            { label: 'Image', value: 'image' },
        ],
    },
    emoji: {
        type: 'text' as const,
        label: 'Emoji',
        group: PROP_GROUPS.CONTENT,
        condition: (props: any) => props.contentType === 'emoji',
    },
    src: {
        ...commonPropMeta.src,
        condition: (props: any) => props.contentType === 'image',
    },
    alt: {
        ...commonPropMeta.imageAlt,
        condition: (props: any) => props.contentType === 'image',
    },
    objectFit: {
        ...commonPropMeta.imageFit,
        condition: (props: any) => props.contentType === 'image',
    },
    size: {
        type: 'range' as const,
        label: 'Size',
        group: PROP_GROUPS.STYLE,
        min: 16,
        max: 256,
        step: 1,
    },
    backgroundColor: commonPropMeta.backgroundColor,
    padding: commonPropMeta.padding,
    borderRadius: commonPropMeta.borderRadius,
    ...commonPropMeta.animationProps,
};

Emoji.craft = {
    props: {
        contentType: 'emoji',
        emoji: "🚀",
        src: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=200&auto=format&fit=crop&q=60",
        alt: "Icon",
        size: 48,
        backgroundColor: "transparent",
        padding: 0,
        borderRadius: 0,
        objectFit: "cover",
    },
    related: {
        settings: createUniversalSettings(propMeta),
    },
    displayName: "Emoji",
};
