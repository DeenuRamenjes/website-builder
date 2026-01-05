"use client";

import React, { useCallback } from "react";
import { useNode } from "@craftjs/core";

interface ListProps {
    items: string[];
    type: "bullet" | "number" | "check";
    color: string;
    fontSize: number;
    spacing: number;
}

export const List = ({
    items = ["Item 1", "Item 2", "Item 3"],
    type = "bullet",
    color = "inherit",
    fontSize = 16,
    spacing = 8,
}: Partial<ListProps>) => {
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

    const renderIcon = (index: number) => {
        switch (type) {
            case "number":
                return <span className="mr-2 font-medium">{index + 1}.</span>;
            case "check":
                return (
                    <svg
                        className="w-5 h-5 mr-2 text-emerald-500 flex-shrink-0"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M5 13l4 4L19 7"
                        />
                    </svg>
                );
            default:
                return <span className="mr-2">•</span>;
        }
    };

    return (
        <div
            ref={ref}
            className={`transition-all duration-200 craft-node ${selected ? "outline outline-2 outline-violet-500 outline-offset-2" : ""
                }`}
        >
            <ul
                style={{
                    color,
                    fontSize: `${fontSize}px`,
                    display: "flex",
                    flexDirection: "column",
                    gap: `${spacing}px`,
                }}
            >
                {items.map((item, index) => (
                    <li key={index} className="flex items-center">
                        {renderIcon(index)}
                        {item}
                    </li>
                ))}
            </ul>
        </div>
    );
};

const ListSettings = () => {
    const {
        actions: { setProp },
        items,
        type,
        color,
        fontSize,
        spacing,
    } = useNode((node) => ({
        items: node.data.props.items,
        type: node.data.props.type,
        color: node.data.props.color,
        fontSize: node.data.props.fontSize,
        spacing: node.data.props.spacing,
    }));

    return (
        <div className="space-y-4">
            <div>
                <label className="settings-label">
                    List Items (one per line)
                </label>
                <textarea
                    value={items?.join("\n") || ""}
                    onChange={(e) =>
                        setProp((props: ListProps) => (props.items = e.target.value.split("\n").filter(Boolean)))
                    }
                    rows={4}
                    className="settings-input w-full min-h-[100px]"
                />
            </div>

            <div>
                <label className="settings-label">
                    List Type
                </label>
                <div className="flex gap-2">
                    {(["bullet", "number", "check"] as const).map((t) => (
                        <button
                            key={t}
                            onClick={() => setProp((props: ListProps) => (props.type = t))}
                            className={`settings-button flex-1 py-2 px-3 rounded-lg text-sm capitalize transition-colors ${type === t ? "active" : ""}`}
                        >
                            {t}
                        </button>
                    ))}
                </div>
            </div>

            <div>
                <label className="settings-label">
                    Text Color
                </label>
                <input
                    type="color"
                    value={color === 'inherit' ? '#000000' : color}
                    onChange={(e) =>
                        setProp((props: ListProps) => (props.color = e.target.value))
                    }
                    className="w-full h-10 rounded-lg cursor-pointer bg-transparent border-0"
                />
            </div>

            <div>
                <label className="settings-label">
                    Font Size
                </label>
                <input
                    type="range"
                    min={12}
                    max={24}
                    value={fontSize}
                    onChange={(e) =>
                        setProp((props: ListProps) => (props.fontSize = parseInt(e.target.value)))
                    }
                    className="w-full accent-violet-500"
                />
                <span className="text-xs text-zinc-500">{fontSize}px</span>
            </div>

            <div>
                <label className="settings-label">
                    Item Spacing
                </label>
                <input
                    type="range"
                    min={0}
                    max={24}
                    value={spacing}
                    onChange={(e) =>
                        setProp((props: ListProps) => (props.spacing = parseInt(e.target.value)))
                    }
                    className="w-full accent-violet-500"
                />
                <span className="text-xs text-zinc-500">{spacing}px</span>
            </div>
        </div>
    );
};

List.craft = {
    props: {
        items: ["Item 1", "Item 2", "Item 3"],
        type: "bullet",
        color: "inherit",
        fontSize: 16,
        spacing: 8,
    },
    related: {
        settings: ListSettings,
    },
    displayName: "List",
};
