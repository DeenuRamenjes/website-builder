"use client";

import React, { useCallback } from "react";
import { useNode } from "@craftjs/core";

interface LinkProps {
    text: string;
    href: string;
    color: string;
    fontSize: number;
    underline: boolean;
    target: "_self" | "_blank";
}

export const Link = ({
    text = "Click here",
    href = "#",
    color = "inherit",
    fontSize = 16,
    underline = true,
    target = "_self",
}: Partial<LinkProps>) => {
    const {
        connectors: { connect, drag },
        selected,
        actions: { setProp },
    } = useNode((state) => ({
        selected: state.events.selected,
    }));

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
            ref={ref}
            href={href}
            target={target}
            onClick={(e) => e.preventDefault()}
            className={`inline-block cursor-pointer transition-all duration-200 hover:opacity-80 craft-node ${selected ? "outline outline-2 outline-violet-500 outline-offset-2" : ""
                }`}
            style={{
                color,
                fontSize: `${fontSize}px`,
                textDecoration: underline ? "underline" : "none",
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

const LinkSettings = () => {
    const {
        actions: { setProp },
        text,
        href,
        color,
        fontSize,
        underline,
        target,
    } = useNode((node) => ({
        text: node.data.props.text,
        href: node.data.props.href,
        color: node.data.props.color,
        fontSize: node.data.props.fontSize,
        underline: node.data.props.underline,
        target: node.data.props.target,
    }));

    return (
        <div className="space-y-4">
            <div>
                <label className="settings-label">
                    Link Text
                </label>
                <input
                    type="text"
                    value={text}
                    onChange={(e) =>
                        setProp((props: LinkProps) => (props.text = e.target.value))
                    }
                    className="settings-input w-full"
                />
            </div>

            <div>
                <label className="settings-label">
                    URL
                </label>
                <input
                    type="text"
                    value={href}
                    onChange={(e) =>
                        setProp((props: LinkProps) => (props.href = e.target.value))
                    }
                    placeholder="https://example.com"
                    className="settings-input w-full"
                />
            </div>

            <div>
                <label className="settings-label">
                    Color
                </label>
                <input
                    type="color"
                    value={color === 'inherit' ? '#000000' : color}
                    onChange={(e) =>
                        setProp((props: LinkProps) => (props.color = e.target.value))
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
                    max={32}
                    value={fontSize}
                    onChange={(e) =>
                        setProp((props: LinkProps) => (props.fontSize = parseInt(e.target.value)))
                    }
                    className="w-full accent-violet-500"
                />
                <span className="text-xs text-zinc-500">{fontSize}px</span>
            </div>

            <div>
                <label className="settings-label">
                    Target
                </label>
                <div className="flex gap-2">
                    {(["_self", "_blank"] as const).map((t) => (
                        <button
                            key={t}
                            onClick={() => setProp((props: LinkProps) => (props.target = t))}
                            className={`settings-button flex-1 py-2 px-3 rounded-lg text-sm transition-colors ${target === t ? "active" : ""}`}
                        >
                            {t === "_self" ? "Same Tab" : "New Tab"}
                        </button>
                    ))}
                </div>
            </div>

            <div className="flex items-center gap-3">
                <input
                    type="checkbox"
                    id="underline"
                    checked={underline}
                    onChange={(e) =>
                        setProp((props: LinkProps) => (props.underline = e.target.checked))
                    }
                    className="w-4 h-4 accent-violet-500"
                />
                <label htmlFor="underline" className="settings-label mb-0">
                    Underline
                </label>
            </div>
        </div>
    );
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
        settings: LinkSettings,
    },
    displayName: "Link",
};
