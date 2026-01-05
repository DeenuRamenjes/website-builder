"use client";

import React, { useCallback } from "react";
import { useNode } from "@craftjs/core";
import { createUniversalSettings, commonPropMeta, PROP_GROUPS } from "../editor/settings";
import { useAnimation, UseAnimationProps } from "../../hooks/useAnimation";

interface LinkProps {
    text: string;
    href: string;
    color: string;
    fontSize: number;
    underline: boolean;
    target: "_self" | "_blank";
}

interface FullLinkProps extends LinkProps, UseAnimationProps { }

export const Link = ({
    text = "Click here",
    href = "#",
    color = "inherit",
    fontSize = 16,
    underline = true,
    target = "_self",
    ...animationProps
}: Partial<FullLinkProps>) => {
    const {
        connectors: { connect, drag },
        selected,
        actions: { setProp },
    } = useNode((state) => ({
        selected: state.events.selected,
    }));

    const { elementRef, animationStyles, animationClassName } = useAnimation(animationProps);

    const ref = useCallback(
        (node: HTMLAnchorElement | null) => {
            if (node) {
                connect(drag(node));
            }
        },
        [connect, drag]
    );

    return (
        <a
            ref={(node) => {
                ref(node);
                elementRef.current = node;
            }}
            href={href}
            target={target}
            onClick={(e) => e.preventDefault()}
            className={`inline-block cursor-pointer transition-all duration-200 hover:opacity-80 craft-node ${animationClassName} ${selected ? "outline outline-2 outline-violet-500 outline-offset-2" : ""
                }`}
            style={{
                color,
                fontSize: `${fontSize}px`,
                textDecoration: underline ? "underline" : "none",
                ...animationStyles
            }}
            onDoubleClick={() => {
                const newText = prompt("Enter link text:", text);
                if (newText) {
                    setProp((props: LinkProps) => (props.text = newText));
                }
            }}
        >
            {text}
        </a>
    );
};

const propMeta = {
    text: commonPropMeta.text,
    href: {
        type: 'text' as const,
        label: 'URL',
        group: PROP_GROUPS.CONTENT,
        placeholder: 'https://example.com',
    },
    color: commonPropMeta.color,
    fontSize: commonPropMeta.fontSize,
    target: {
        type: 'select' as const,
        label: 'Target',
        group: PROP_GROUPS.CONTENT,
        options: [
            { label: 'Same Tab', value: '_self' },
            { label: 'New Tab', value: '_blank' },
        ],
    },
    underline: {
        type: 'toggle' as const,
        label: 'Underline',
        group: PROP_GROUPS.STYLE,
    },
    ...commonPropMeta.animationProps,
};

Link.craft = {
    props: {
        text: "Click here",
        href: "#",
        color: "inherit",
        fontSize: 16,
        underline: true,
        target: "_self",
    },
    related: {
        settings: createUniversalSettings(propMeta),
    },
    displayName: "Link",
};
