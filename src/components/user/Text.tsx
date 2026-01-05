"use client";

import React, { useState, useEffect, useCallback } from "react";
import { useNode } from "@craftjs/core";
import ContentEditable from "react-contenteditable";
import { createUniversalSettings, commonPropMeta, PROP_GROUPS } from "../editor/settings";

interface TextProps {
    text: string;
    fontSize: number;
    fontWeight: string;
    color: string;
    textAlign: "left" | "center" | "right" | "justify";
    lineHeight: number;
    italic: boolean;
}

export const Text = ({
    text = "Edit this text",
    fontSize = 16,
    fontWeight = "400",
    color = "inherit",
    textAlign = "left",
    lineHeight = 1.5,
    italic = false,
}: Partial<TextProps>) => {
    const {
        connectors: { connect, drag },
        selected,
        actions: { setProp },
    } = useNode((state) => ({
        selected: state.events.selected,
        dragged: state.events.dragged,
    }));

    const [editable, setEditable] = useState(false);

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
            ref={ref}
            onClick={() => selected && setEditable(true)}
            className={`cursor-pointer transition-all duration-200 craft-node ${selected ? "outline outline-2 outline-violet-500 outline-offset-2" : ""
                }`}
        >
            <ContentEditable
                html={text}
                disabled={!editable}
                onChange={(e) =>
                    setProp(
                        (props: TextProps) =>
                            (props.text = e.target.value.replace(/<\/?[^>]+(>|$)/g, ""))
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
