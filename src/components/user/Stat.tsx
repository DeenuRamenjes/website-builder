"use client";

import React, { useCallback } from "react";
import { useNode } from "@craftjs/core";

interface StatProps {
    value: string;
    label: string;
    valueColor: string;
    labelColor: string;
    valueSize: number;
    labelSize: number;
    alignment: "left" | "center" | "right";
    backgroundColor: string;
    padding: number;
    borderRadius: number;
}

export const Stat = ({
    value = "100+",
    label = "Projects",
    valueColor = "#7c3aed",
    labelColor = "var(--section-text-muted)",
    valueSize = 36,
    labelSize = 14,
    alignment = "center",
    backgroundColor = "transparent",
    padding = 16,
    borderRadius = 12,
}: Partial<StatProps>) => {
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
            className={`transition-all duration-200 craft-node ${selected ? "ring-2 ring-violet-500 ring-offset-2" : ""
                }`}
            style={{
                textAlign: alignment,
                backgroundColor,
                padding,
                borderRadius,
            }}
        >
            <div
                className="font-bold"
                style={{ fontSize: valueSize, color: valueColor }}
            >
                {value}
            </div>
            <div
                style={{ fontSize: labelSize, color: labelColor }}
            >
                {label}
            </div>
        </div>
    );
};

const StatSettings = () => {
    const {
        actions: { setProp },
        value,
        label,
        valueColor,
        labelColor,
        valueSize,
        labelSize,
        alignment,
        backgroundColor,
        padding,
        borderRadius,
    } = useNode((node) => ({
        value: node.data.props.value,
        label: node.data.props.label,
        valueColor: node.data.props.valueColor,
        labelColor: node.data.props.labelColor,
        valueSize: node.data.props.valueSize,
        labelSize: node.data.props.labelSize,
        alignment: node.data.props.alignment,
        backgroundColor: node.data.props.backgroundColor,
        padding: node.data.props.padding,
        borderRadius: node.data.props.borderRadius,
    }));

    return (
        <div className="space-y-4">
            <div>
                <label className="settings-label">Value</label>
                <input
                    type="text"
                    value={value || ""}
                    onChange={(e) =>
                        setProp((props: StatProps) => (props.value = e.target.value))
                    }
                    className="settings-input w-full"
                />
            </div>

            <div>
                <label className="settings-label">Label</label>
                <input
                    type="text"
                    value={label || ""}
                    onChange={(e) =>
                        setProp((props: StatProps) => (props.label = e.target.value))
                    }
                    className="settings-input w-full"
                />
            </div>

            <div>
                <label className="settings-label">Value Size</label>
                <input
                    type="range"
                    min={16}
                    max={72}
                    value={valueSize || 36}
                    onChange={(e) =>
                        setProp((props: StatProps) => (props.valueSize = parseInt(e.target.value)))
                    }
                    className="w-full accent-violet-500"
                />
                <span className="text-xs text-zinc-500">{valueSize}px</span>
            </div>

            <div>
                <label className="settings-label">Label Size</label>
                <input
                    type="range"
                    min={10}
                    max={24}
                    value={labelSize || 14}
                    onChange={(e) =>
                        setProp((props: StatProps) => (props.labelSize = parseInt(e.target.value)))
                    }
                    className="w-full accent-violet-500"
                />
                <span className="text-xs text-zinc-500">{labelSize}px</span>
            </div>

            <div>
                <label className="settings-label">Value Color</label>
                <input
                    type="color"
                    value={valueColor || "#7c3aed"}
                    onChange={(e) =>
                        setProp((props: StatProps) => (props.valueColor = e.target.value))
                    }
                    className="w-full h-10 rounded-lg cursor-pointer bg-transparent border-0"
                />
            </div>

            <div>
                <label className="settings-label">Label Color</label>
                <input
                    type="color"
                    value={labelColor?.startsWith('var') ? '#888888' : labelColor || "#888888"}
                    onChange={(e) =>
                        setProp((props: StatProps) => (props.labelColor = e.target.value))
                    }
                    className="w-full h-10 rounded-lg cursor-pointer bg-transparent border-0"
                />
            </div>

            <div>
                <label className="settings-label">Alignment</label>
                <div className="flex gap-2">
                    {(["left", "center", "right"] as const).map((align) => (
                        <button
                            key={align}
                            onClick={() =>
                                setProp((props: StatProps) => (props.alignment = align))
                            }
                            className={`settings-button flex-1 py-2 px-3 rounded-lg text-sm capitalize ${alignment === align ? "active" : ""
                                }`}
                        >
                            {align}
                        </button>
                    ))}
                </div>
            </div>

            <div>
                <label className="settings-label">Background Color</label>
                <input
                    type="color"
                    value={backgroundColor === 'transparent' ? '#1a1a25' : backgroundColor || "#1a1a25"}
                    onChange={(e) =>
                        setProp((props: StatProps) => (props.backgroundColor = e.target.value))
                    }
                    className="w-full h-10 rounded-lg cursor-pointer bg-transparent border-0"
                />
            </div>

            <div>
                <label className="settings-label">Padding</label>
                <input
                    type="range"
                    min={0}
                    max={48}
                    value={padding || 16}
                    onChange={(e) =>
                        setProp((props: StatProps) => (props.padding = parseInt(e.target.value)))
                    }
                    className="w-full accent-violet-500"
                />
                <span className="text-xs text-zinc-500">{padding}px</span>
            </div>

            <div>
                <label className="settings-label">Border Radius</label>
                <input
                    type="range"
                    min={0}
                    max={32}
                    value={borderRadius || 12}
                    onChange={(e) =>
                        setProp((props: StatProps) => (props.borderRadius = parseInt(e.target.value)))
                    }
                    className="w-full accent-violet-500"
                />
                <span className="text-xs text-zinc-500">{borderRadius}px</span>
            </div>
        </div>
    );
};

Stat.craft = {
    props: {
        value: "100+",
        label: "Projects",
        valueColor: "#7c3aed",
        labelColor: "var(--section-text-muted)",
        valueSize: 36,
        labelSize: 14,
        alignment: "center",
        backgroundColor: "transparent",
        padding: 16,
        borderRadius: 12,
    },
    related: {
        settings: StatSettings,
    },
    displayName: "Stat",
};
