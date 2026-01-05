"use client";

import React, { useCallback } from "react";
import { useNode } from "@craftjs/core";
import { createUniversalSettings, commonPropMeta, PROP_GROUPS } from "../editor/settings";
import { useAnimation, UseAnimationProps } from "../../hooks/useAnimation";

interface AvatarProps {
    src: string;
    alt: string;
    initials: string;
    size: number;
    backgroundColor: string;
    textColor: string;
    borderRadius: number;
    borderWidth: number;
    borderColor: string;
}

interface FullAvatarProps extends AvatarProps, UseAnimationProps { }

export const Avatar = ({
    src = "",
    alt = "Avatar",
    initials = "AB",
    size = 64,
    backgroundColor = "#7c3aed",
    textColor = "#ffffff",
    borderRadius = 50,
    borderWidth = 0,
    borderColor = "#ffffff",
    ...animationProps
}: Partial<FullAvatarProps>) => {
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

    const fontSize = Math.floor(size * 0.4);

    return (
        <div
            ref={(node) => {
                ref(node);
                elementRef.current = node;
            }}
            className={`flex-shrink-0 flex items-center justify-center overflow-hidden transition-all duration-200 craft-node ${animationClassName} ${selected ? "ring-2 ring-violet-500 ring-offset-2" : ""
                }`}
            style={{
                width: size,
                height: size,
                backgroundColor: src ? "transparent" : backgroundColor,
                borderRadius: `${borderRadius}%`,
                border: borderWidth ? `${borderWidth}px solid ${borderColor}` : "none",
                ...animationStyles
            }}
        >
            {src ? (
                <img src={src} alt={alt} className="w-full h-full object-cover" />
            ) : (
                <span style={{ color: textColor, fontSize, fontWeight: 700 }}>
                    {initials}
                </span>
            )}
        </div>
    );
};

const propMeta = {
    src: commonPropMeta.src,
    initials: {
        type: 'text' as const,
        label: 'Initials',
        group: PROP_GROUPS.CONTENT,
        placeholder: 'AB',
        condition: (props: any) => !props.src,
    },
    alt: commonPropMeta.imageAlt,
    size: {
        type: 'range' as const,
        label: 'Size',
        group: PROP_GROUPS.STYLE,
        min: 24,
        max: 200,
        step: 4,
    },
    borderRadius: {
        type: 'range' as const,
        label: 'Border Radius',
        group: PROP_GROUPS.STYLE,
        min: 0,
        max: 50,
        step: 2,
    },
    backgroundColor: commonPropMeta.backgroundColor,
    textColor: commonPropMeta.textColor,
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

Avatar.craft = {
    props: {
        src: "",
        alt: "Avatar",
        initials: "AB",
        size: 64,
        backgroundColor: "#7c3aed",
        textColor: "#ffffff",
        borderRadius: 50,
        borderWidth: 0,
        borderColor: "#ffffff",
    },
    related: {
        settings: createUniversalSettings(propMeta),
    },
    displayName: "Avatar",
};
