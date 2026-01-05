"use client";

import React, { useState, useEffect, useCallback } from "react";
import { useNode } from "@craftjs/core";
import ContentEditable from "react-contenteditable";
import { createUniversalSettings, commonPropMeta, PROP_GROUPS } from "../editor/settings";
import { useAnimation, UseAnimationProps } from "../../hooks/useAnimation";

interface HeadingProps {
    text: string;
    level: 1 | 2 | 3 | 4 | 5 | 6;
    color: string;
    textAlign: "left" | "center" | "right" | "justify";
    fontSize?: number;
    fontWeight?: string;
}

interface FullHeadingProps extends HeadingProps, UseAnimationProps { }

export const Heading = ({
    text = "Heading",
    level = 1,
    color = "inherit",
    textAlign = "left",
    fontSize,
    fontWeight,
    ...animationProps
}: Partial<FullHeadingProps>) => {
    const {
        connectors: { connect, drag },
        selected,
        actions: { setProp },
    } = useNode((state) => ({
        selected: state.events.selected,
    }));

    const [editable, setEditable] = useState(false);
    const { elementRef, animationStyles, animationClassName } = useAnimation(animationProps);

    const nodeRef = useCallback(
        (node: HTMLDivElement | null) => {
            if (node) {
                connect(drag(node));
            }
        },
        [connect, drag]
    );

    useEffect(() => {
        if (!selected) {
            setEditable(false);
        }
    }, [selected]);

    const fontSizes = {
        1: "text-4xl md:text-5xl",
        2: "text-3xl md:text-4xl",
        3: "text-2xl md:text-3xl",
        4: "text-xl md:text-2xl",
        5: "text-lg md:text-xl",
        6: "text-base md:text-lg",
    };

    const Tag = `h${level}` as keyof React.JSX.IntrinsicElements;

    return (
        <div
            ref={(node) => {
                nodeRef(node);
                elementRef.current = node;
            }}
            onClick={() => selected && setEditable(true)}
            className={`cursor-pointer transition-all duration-200 craft-node ${animationClassName} ${selected ? "outline outline-2 outline-violet-500 outline-offset-2" : ""
                }`}
            style={animationStyles}
        >
            <ContentEditable
                html={text}
                disabled={!editable}
                onChange={(e) =>
                    setProp(
                        (props: HeadingProps) =>
                            (props.text = e.target.value.replace(/<\/?[^>]+(>|$)/g, ""))
                    )
                }
                tagName={Tag}
                className={`font-bold ${fontSizes[level]} focus:outline-none`}
                style={{
                    color,
                    textAlign,
                    fontSize: fontSize ? `${fontSize}px` : undefined,
                    fontWeight: fontWeight || undefined,
                }}
            />
        </div>
    );
};

const propMeta = {
    text: commonPropMeta.text,
    level: {
        type: 'select' as const,
        label: 'Level',
        group: PROP_GROUPS.TYPOGRAPHY,
        options: [
            { label: 'H1', value: '1' },
            { label: 'H2', value: '2' },
            { label: 'H3', value: '3' },
            { label: 'H4', value: '4' },
            { label: 'H5', value: '5' },
            { label: 'H6', value: '6' },
        ],
    },
    fontSize: commonPropMeta.fontSize,
    fontWeight: commonPropMeta.fontWeight,
    color: commonPropMeta.color,
    textAlign: commonPropMeta.textAlign,
    ...commonPropMeta.animationProps,
};

Heading.craft = {
    props: {
        text: "Heading",
        level: 1,
        color: "inherit",
        textAlign: "left",
    },
    related: {
        settings: createUniversalSettings(propMeta),
    },
    displayName: "Heading",
};
