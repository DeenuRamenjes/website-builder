"use client";

import React, { useCallback } from "react";
import { useNode } from "@craftjs/core";
import ContentEditable from "react-contenteditable";
import { createUniversalSettings, commonPropMeta, PROP_GROUPS } from "../editor/settings";
import { useAnimation, UseAnimationProps } from "../../hooks/useAnimation";

interface ParagraphProps {
    text: string;
    fontSize: number;
    fontWeight: string;
    color: string;
    textAlign: "left" | "center" | "right" | "justify";
    lineHeight: number;
    italic: boolean;
    marginBottom: number;
}

interface FullParagraphProps extends ParagraphProps, UseAnimationProps { }

export const Paragraph = ({
    text = "Insert your paragraph text here. This component is optimized for longer descriptions and body text on your website.",
    fontSize = 16,
    fontWeight = "400",
    color = "var(--section-text-muted)",
    textAlign = "left",
    lineHeight = 1.6,
    italic = false,
    marginBottom = 16,
    ...animationProps
}: Partial<FullParagraphProps>) => {
    const {
        connectors: { connect, drag },
        actions: { setProp },
        selected,
    } = useNode((state) => ({
        selected: state.events.selected,
    }));

    const { elementRef, animationStyles, animationClassName } = useAnimation(animationProps);

    const ref = useCallback(
        (node: HTMLElement | null) => {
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
            className={`craft-node ${animationClassName} ${selected ? "ring-2 ring-violet-500 ring-offset-2" : ""}`}
            style={animationStyles}
        >
            <ContentEditable
                html={text}
                disabled={false}
                onChange={(e) =>
                    setProp((props: ParagraphProps) => (props.text = e.target.value))
                }
                tagName="p"
                style={{
                    fontSize: `${fontSize}px`,
                    fontWeight,
                    color,
                    textAlign,
                    lineHeight,
                    fontStyle: italic ? "italic" : "normal",
                    marginBottom: `${marginBottom}px`,
                    outline: "none",
                }}
            />
        </div>
    );
};

const propMeta = {
    text: commonPropMeta.description,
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
    marginBottom: {
        type: 'range' as const,
        label: 'Margin Bottom',
        group: PROP_GROUPS.LAYOUT,
        min: 0,
        max: 64,
        step: 4,
    },
    ...commonPropMeta.animationProps,
};

Paragraph.craft = {
    props: {
        text: "Insert your paragraph text here. This component is optimized for longer descriptions and body text on your website.",
        fontSize: 16,
        fontWeight: "400",
        color: "var(--section-text-muted)",
        textAlign: "left",
        lineHeight: 1.6,
        italic: false,
        marginBottom: 16,
    },
    related: {
        settings: createUniversalSettings(propMeta),
    },
    displayName: "Paragraph",
};
