"use client";

import React, { useCallback } from "react";
import { useNode } from "@craftjs/core";

interface SpacerProps {
    height: number;
}

export const Spacer = ({ height = 40 }: Partial<SpacerProps>) => {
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
            className={`w-full cursor-pointer transition-all duration-200 relative craft-node ${selected ? "outline outline-2 outline-violet-500 outline-offset-2" : ""
                }`}
            style={{ height: `${height}px` }}
        >
            {selected && (
                <div className="absolute inset-0 flex items-center justify-center bg-violet-500/10 border border-dashed border-violet-500/50 rounded">
                    <span className="text-xs text-violet-400">{height}px</span>
                </div>
            )}
        </div>
    );
};

const SpacerSettings = () => {
    const {
        actions: { setProp },
        height,
    } = useNode((node) => ({
        height: node.data.props.height,
    }));

    return (
        <div className="space-y-4">
            <div>
                <label className="settings-label">
                    Height
                </label>
                <input
                    type="range"
                    min={8}
                    max={200}
                    value={height}
                    onChange={(e) =>
                        setProp((props: SpacerProps) => (props.height = parseInt(e.target.value)))
                    }
                    className="w-full accent-violet-500"
                />
                <span className="text-xs text-zinc-500">{height}px</span>
            </div>
        </div>
    );
};

Spacer.craft = {
    props: {
        height: 40,
    },
    related: {
        settings: SpacerSettings,
    },
    displayName: "Spacer",
};
