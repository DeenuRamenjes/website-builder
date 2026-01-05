"use client";

import React, { useCallback } from "react";
import { useNode } from "@craftjs/core";
import { createUniversalSettings, commonPropMeta, PROP_GROUPS } from "../editor/settings";
import { useAnimation, UseAnimationProps } from "../../hooks/useAnimation";

interface ButtonProps {
    text: string;
    size: "sm" | "md" | "lg";
    variant: "solid" | "outline" | "ghost";
    backgroundColor: string;
    textColor: string;
    borderRadius: number;
    fullWidth: boolean;
    href: string;
    linkType: "none" | "url" | "page";
    openInNewTab: boolean;
}

interface FullButtonProps extends ButtonProps, UseAnimationProps { }

export const Button = ({
    text = "Click me",
    size = "md",
    variant = "solid",
    backgroundColor = "#7c3aed",
    textColor = "#ffffff",
    borderRadius = 8,
    fullWidth = false,
    href = "",
    linkType = "none",
    openInNewTab = false,
    ...animationProps
}: Partial<FullButtonProps>) => {
    const {
        connectors: { connect, drag },
        selected,
    } = useNode((state) => ({
        selected: state.events.selected,
    }));

    const { elementRef, animationStyles, animationClassName } = useAnimation(animationProps);

    const nodeRef = useCallback(
        (node: HTMLElement | null) => {
            if (node) {
                connect(drag(node));
            }
        },
        [connect, drag]
    );

    const sizeClasses = {
        sm: "px-3 py-1.5 text-sm",
        md: "px-4 py-2 text-base",
        lg: "px-6 py-3 text-lg",
    };

    const getStyles = (): React.CSSProperties => {
        const base: React.CSSProperties = {
            borderRadius: `${borderRadius}px`,
            width: fullWidth ? "100%" : "auto",
            transition: "all 0.2s ease",
            display: "inline-block",
            textDecoration: "none",
            textAlign: "center",
        };

        switch (variant) {
            case "solid":
                return {
                    ...base,
                    backgroundColor,
                    color: textColor,
                    border: "none",
                };
            case "outline":
                return {
                    ...base,
                    backgroundColor: "transparent",
                    color: backgroundColor,
                    border: `2px solid ${backgroundColor}`,
                };
            case "ghost":
                return {
                    ...base,
                    backgroundColor: "transparent",
                    color: backgroundColor,
                    border: "none",
                };
            default:
                return base;
        }
    };

    const commonClassName = `font-medium cursor-pointer hover:opacity-80 craft-node ${animationClassName} ${sizeClasses[size]} ${selected ? "ring-2 ring-violet-500 ring-offset-2" : ""}`;

    const combinedStyles = {
        ...getStyles(),
        ...animationStyles
    };

    // If link is set and not "none", render as an anchor
    if (linkType !== "none" && href) {
        return (
            <a
                ref={(node) => {
                    nodeRef(node);
                    elementRef.current = node;
                }}
                href={href}
                target={openInNewTab ? "_blank" : "_self"}
                rel={openInNewTab ? "noopener noreferrer" : undefined}
                className={commonClassName}
                style={combinedStyles}
            >
                {text}
            </a>
        );
    }

    return (
        <button
            ref={(node) => {
                nodeRef(node);
                elementRef.current = node;
            }}
            className={commonClassName}
            style={combinedStyles}
        >
            {text}
        </button>
    );
};

const propMeta = {
    text: commonPropMeta.buttonText,
    variant: commonPropMeta.buttonVariant,
    size: commonPropMeta.buttonSize,
    backgroundColor: commonPropMeta.backgroundColor,
    textColor: commonPropMeta.textColor,
    borderRadius: commonPropMeta.borderRadius,
    fullWidth: commonPropMeta.fullWidth,
    linkType: {
        type: 'select' as const,
        label: 'Link Type',
        group: PROP_GROUPS.BUTTON,
        options: [
            { label: 'None', value: 'none' },
            { label: 'URL', value: 'url' },
            { label: 'Page', value: 'page' },
        ],
    },
    href: {
        type: 'text' as const,
        label: 'Link / Slug',
        group: PROP_GROUPS.BUTTON,
        condition: (props: any) => props.linkType !== 'none',
    },
    openInNewTab: {
        type: 'toggle' as const,
        label: 'Open in new tab',
        group: PROP_GROUPS.BUTTON,
        condition: (props: any) => props.linkType !== 'none',
    },
    ...commonPropMeta.animationProps,
};

Button.craft = {
    props: {
        text: "Click me",
        size: "md",
        variant: "solid",
        backgroundColor: "#7c3aed",
        textColor: "#ffffff",
        borderRadius: 8,
        fullWidth: false,
        href: "",
        linkType: "none",
        openInNewTab: false,
    },
    related: {
        settings: createUniversalSettings(propMeta),
    },
    displayName: "Button",
};
