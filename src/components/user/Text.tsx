"use client";

import React, { useState, useEffect, useCallback } from "react";
import { useNode } from "@craftjs/core";
import ContentEditable from "react-contenteditable";
import { createUniversalSettings, commonPropMeta, PROP_GROUPS } from "../editor/settings";
import { useAnimation, UseAnimationProps } from "../../hooks/useAnimation";

interface TextProps {
    text: string;
    fontSize: number;
    fontWeight: string;
    color: string;
    textAlign: "left" | "center" | "right" | "justify";
    lineHeight: number;
    italic: boolean;
}

interface FullTextProps extends TextProps, UseAnimationProps { }

// Inner component that uses Craft.js hooks
const CraftText = ({
    text = "Edit this text",
    fontSize = 16,
    fontWeight = "400",
    color = "inherit",
    textAlign = "left",
    lineHeight = 1.5,
    italic = false,
    ...animationProps
}: Partial<FullTextProps>) => {
    const {
        connectors: { connect, drag },
        selected,
        actions: { setProp },
    } = useNode((state) => ({
        selected: state.events.selected,
        dragged: state.events.dragged,
    }));

    const [editable, setEditable] = useState(false);
    const { elementRef, animationStyles, animationClassName } = useAnimation(animationProps);

    const ref = useCallback(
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

    return (
        <div
            ref={(node) => {
                ref(node);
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
                        (props: TextProps) =>
                            (props.text = e.target.value.replace(/<\/?[^>]+(\>|$)/g, ""))
                    )
                }
                tagName="p"
                style={{
                    fontSize: `${fontSize}px`,
                    fontWeight,
                    color,
                    textAlign,
                    lineHeight,
                    fontStyle: italic ? "italic" : "normal",
                    outline: "none",
                    minHeight: "1em",
                }}
                className="focus:outline-none"
            />
        </div>
    );
};

// Simple text component without Craft.js hooks - for use in dynamic maps
const SimpleText = ({
    text = "",
    fontSize = 16,
    fontWeight = "400",
    color = "inherit",
    textAlign = "left",
    lineHeight = 1.5,
    italic = false,
}: Partial<FullTextProps>) => {
    return (
        <p
            style={{
                fontSize: `${fontSize}px`,
                fontWeight,
                color,
                textAlign,
                lineHeight,
                fontStyle: italic ? "italic" : "normal",
                margin: 0,
            }}
        >
            {text}
        </p>
    );
};

// Wrapper component that detects context
export const Text = (props: Partial<FullTextProps> & { __isCraftElement?: boolean }) => {
    // If explicitly marked as a craft element (by Element wrapper), use CraftText
    // Otherwise, render as simple text for use in maps
    if (props.__isCraftElement) {
        return <CraftText {...props} />;
    }

    // Try to detect if we're in a Craft.js context by checking if useNode works
    try {
        return <CraftText {...props} />;
    } catch {
        return <SimpleText {...props} />;
    }
};

const propMeta = {
    text: commonPropMeta.text,
    fontSize: commonPropMeta.fontSize,
    fontWeight: commonPropMeta.fontWeight,
    color: commonPropMeta.color,
    textAlign: commonPropMeta.textAlign,
    lineHeight: commonPropMeta.lineHeight,
    italic: {
        type: 'toggle' as const,
        label: 'Italic',
        group: PROP_GROUPS.TYPOGRAPHY,
    },
    ...commonPropMeta.animationProps, // I need to define this in commonPropMeta
};

Text.craft = {
    props: {
        text: "Edit this text",
        fontSize: 16,
        fontWeight: "400",
        color: "inherit",
        textAlign: "left",
        lineHeight: 1.5,
        italic: false,
    },
    related: {
        settings: createUniversalSettings(propMeta),
    },
    displayName: "Text",
};
