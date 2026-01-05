"use client";

import React, { useCallback } from "react";
import { useNode } from "@craftjs/core";

interface DividerProps {
    color: string;
    height: number;
    marginY: number;
}

export const Divider = ({
    color = "#3f3f46",
    height = 1,
    marginY = 20,
}: Partial<DividerProps>) => {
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
            className={`w-full cursor-pointer transition-all duration-200 craft-node ${selected ? "outline outline-2 outline-violet-500 outline-offset-2" : ""
                }`}
            style={{
                marginTop: `${marginY}px`,
                marginBottom: `${marginY}px`,
            }}
        >
            <hr
                style={{
                    backgroundColor: color,
                    height: `${height}px`,
                    border: "none",
                }}
            />
        </div>
    );
};

const DividerSettings = () => {
    const {
        actions: { setProp },
        color,
        height,
        marginY,
    } = useNode((node) => ({
        color: node.data.props.color,
        height: node.data.props.height,
        marginY: node.data.props.marginY,
    }));

    return (
        <div className="space-y-4">
            <div>
                <label className="settings-label">
                    Color
                </label>
                <input
                    type="color"
                    value={color}
                    onChange={(e) =>
                        setProp((props: DividerProps) => (props.color = e.target.value))
                    }
                    className="w-full h-10 rounded-lg cursor-pointer bg-transparent border-0"
                />
            </div>

            <div>
                <label className="settings-label">
                    Height
                </label>
                <input
                    type="range"
                    min={1}
                    max={10}
                    value={height}
                    onChange={(e) =>
                        setProp((props: DividerProps) => (props.height = parseInt(e.target.value)))
                    }
                    className="w-full accent-violet-500"
                />
                <span className="text-xs text-zinc-500">{height}px</span>
            </div>

            <div>
                <label className="settings-label">
                    Vertical Margin
                </label>
                <input
                    type="range"
                    min={0}
                    max={50}
                    value={marginY}
                    onChange={(e) =>
                        setProp((props: DividerProps) => (props.marginY = parseInt(e.target.value)))
                    }
                    className="w-full accent-violet-500"
                />
                <span className="text-xs text-zinc-500">{marginY}px</span>
            </div>
        </div>
    );
};

Divider.craft = {
    props: {
        color: "#3f3f46",
        height: 1,
        marginY: 20,
    },
    related: {
        settings: DividerSettings,
    },
    displayName: "Divider",
};
