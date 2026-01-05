"use client";

import React, { useCallback } from "react";
import { useNode } from "@craftjs/core";

interface BadgeProps {
    text: string;
    backgroundColor: string;
    textColor: string;
    size: "sm" | "md" | "lg";
    rounded: boolean;
}

export const Badge = ({
    text = "Badge",
    backgroundColor = "#7c3aed",
    textColor = "#ffffff",
    size = "md",
    rounded = true,
}: Partial<BadgeProps>) => {
    const {
        connectors: { connect, drag },
        selected,
    } = useNode((state) => ({
        selected: state.events.selected,
    }));

    const ref = useCallback(
        (node: HTMLSpanElement | null) => {
            if (node) {
                connect(drag(node));
            }
        },
        [connect, drag]
    );

    const sizeClasses = {
        sm: "px-2 py-0.5 text-xs",
        md: "px-2.5 py-1 text-sm",
        lg: "px-3 py-1.5 text-base",
    };

    return (
        <span
            ref={ref}
            className={`inline-flex items-center font-medium transition-all duration-200 craft-node ${sizeClasses[size]
                } ${rounded ? "rounded-full" : "rounded-md"} ${selected ? "ring-2 ring-violet-500 ring-offset-2" : ""
                }`}
            style={{
                backgroundColor,
                color: textColor,
            }}
        >
            {text}
        </span>
    );
};

const BadgeSettings = () => {
    const {
        actions: { setProp },
        text,
        backgroundColor,
        textColor,
        size,
        rounded,
    } = useNode((node) => ({
        text: node.data.props.text,
        backgroundColor: node.data.props.backgroundColor,
        textColor: node.data.props.textColor,
        size: node.data.props.size,
        rounded: node.data.props.rounded,
    }));

    return (
        <div className="space-y-4">
            <div>
                <label className="settings-label">
                    Text
                </label>
                <input
                    type="text"
                    value={text}
                    onChange={(e) =>
                        setProp((props: BadgeProps) => (props.text = e.target.value))
                    }
                    className="settings-input w-full"
                />
            </div>

            <div>
                <label className="settings-label">
                    Size
                </label>
                <div className="flex gap-2">
                    {(["sm", "md", "lg"] as const).map((s) => (
                        <button
                            key={s}
                            onClick={() => setProp((props: BadgeProps) => (props.size = s))}
                            className={`settings-button flex-1 py-2 px-3 rounded-lg text-sm uppercase transition-colors ${size === s ? "active" : ""}`}
                        >
                            {s}
                        </button>
                    ))}
                </div>
            </div>

            <div>
                <label className="settings-label">
                    Background Color
                </label>
                <input
                    type="color"
                    value={backgroundColor}
                    onChange={(e) =>
                        setProp((props: BadgeProps) => (props.backgroundColor = e.target.value))
                    }
                    className="w-full h-10 rounded-lg cursor-pointer bg-transparent border-0"
                />
            </div>

            <div>
                <label className="settings-label">
                    Text Color
                </label>
                <input
                    type="color"
                    value={textColor}
                    onChange={(e) =>
                        setProp((props: BadgeProps) => (props.textColor = e.target.value))
                    }
                    className="w-full h-10 rounded-lg cursor-pointer bg-transparent border-0"
                />
            </div>

            <div className="flex items-center gap-3">
                <input
                    type="checkbox"
                    id="rounded"
                    checked={rounded}
                    onChange={(e) =>
                        setProp((props: BadgeProps) => (props.rounded = e.target.checked))
                    }
                    className="w-4 h-4 accent-violet-500"
                />
                <label htmlFor="rounded" className="settings-label mb-0">
                    Fully Rounded
                </label>
            </div>
        </div>
    );
};

Badge.craft = {
    props: {
        text: "Badge",
        backgroundColor: "#7c3aed",
        textColor: "#ffffff",
        size: "md",
        rounded: true,
    },
    related: {
        settings: BadgeSettings,
    },
    displayName: "Badge",
};
