"use client";

import React, { useCallback } from "react";
import { useNode } from "@craftjs/core";

interface AvatarProps {
    src: string;
    alt: string;
    initials: string;
    size: number;
    backgroundColor: string;
    textColor: string;
    borderRadius: number;
    borderWidth: number;
    borderColor: string;
}

export const Avatar = ({
    src = "",
    alt = "Avatar",
    initials = "AB",
    size = 64,
    backgroundColor = "#7c3aed",
    textColor = "#ffffff",
    borderRadius = 50,
    borderWidth = 0,
    borderColor = "#ffffff",
}: Partial<AvatarProps>) => {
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

    const fontSize = Math.floor(size * 0.4);

    return (
        <div
            ref={ref}
            className={`flex-shrink-0 flex items-center justify-center overflow-hidden transition-all duration-200 craft-node ${selected ? "ring-2 ring-violet-500 ring-offset-2" : ""
                }`}
            style={{
                width: size,
                height: size,
                backgroundColor: src ? "transparent" : backgroundColor,
                borderRadius: `${borderRadius}%`,
                border: borderWidth ? `${borderWidth}px solid ${borderColor}` : "none",
            }}
        >
            {src ? (
                <img src={src} alt={alt} className="w-full h-full object-cover" />
            ) : (
                <span style={{ color: textColor, fontSize, fontWeight: 700 }}>
                    {initials}
                </span>
            )}
        </div>
    );
};

const AvatarSettings = () => {
    const {
        actions: { setProp },
        src,
        alt,
        initials,
        size,
        backgroundColor,
        textColor,
        borderRadius,
        borderWidth,
        borderColor,
    } = useNode((node) => ({
        src: node.data.props.src,
        alt: node.data.props.alt,
        initials: node.data.props.initials,
        size: node.data.props.size,
        backgroundColor: node.data.props.backgroundColor,
        textColor: node.data.props.textColor,
        borderRadius: node.data.props.borderRadius,
        borderWidth: node.data.props.borderWidth,
        borderColor: node.data.props.borderColor,
    }));

    return (
        <div className="space-y-4">
            <div>
                <label className="settings-label">Image URL (optional)</label>
                <input
                    type="text"
                    value={src || ""}
                    onChange={(e) =>
                        setProp((props: AvatarProps) => (props.src = e.target.value))
                    }
                    placeholder="https://example.com/avatar.jpg"
                    className="settings-input w-full"
                />
            </div>

            <div>
                <label className="settings-label">Initials (if no image)</label>
                <input
                    type="text"
                    value={initials || ""}
                    maxLength={3}
                    onChange={(e) =>
                        setProp((props: AvatarProps) => (props.initials = e.target.value.toUpperCase()))
                    }
                    className="settings-input w-full"
                />
            </div>

            <div>
                <label className="settings-label">Alt Text</label>
                <input
                    type="text"
                    value={alt || ""}
                    onChange={(e) =>
                        setProp((props: AvatarProps) => (props.alt = e.target.value))
                    }
                    className="settings-input w-full"
                />
            </div>

            <div>
                <label className="settings-label">Size</label>
                <input
                    type="range"
                    min={24}
                    max={200}
                    value={size || 64}
                    onChange={(e) =>
                        setProp((props: AvatarProps) => (props.size = parseInt(e.target.value)))
                    }
                    className="w-full accent-violet-500"
                />
                <span className="text-xs text-zinc-500">{size}px</span>
            </div>

            <div>
                <label className="settings-label">Border Radius</label>
                <input
                    type="range"
                    min={0}
                    max={50}
                    value={borderRadius || 50}
                    onChange={(e) =>
                        setProp((props: AvatarProps) => (props.borderRadius = parseInt(e.target.value)))
                    }
                    className="w-full accent-violet-500"
                />
                <span className="text-xs text-zinc-500">{borderRadius}%</span>
            </div>

            <div>
                <label className="settings-label">Background Color</label>
                <input
                    type="color"
                    value={backgroundColor || "#7c3aed"}
                    onChange={(e) =>
                        setProp((props: AvatarProps) => (props.backgroundColor = e.target.value))
                    }
                    className="w-full h-10 rounded-lg cursor-pointer bg-transparent border-0"
                />
            </div>

            <div>
                <label className="settings-label">Text Color</label>
                <input
                    type="color"
                    value={textColor || "#ffffff"}
                    onChange={(e) =>
                        setProp((props: AvatarProps) => (props.textColor = e.target.value))
                    }
                    className="w-full h-10 rounded-lg cursor-pointer bg-transparent border-0"
                />
            </div>

            <div>
                <label className="settings-label">Border Width</label>
                <input
                    type="range"
                    min={0}
                    max={8}
                    value={borderWidth || 0}
                    onChange={(e) =>
                        setProp((props: AvatarProps) => (props.borderWidth = parseInt(e.target.value)))
                    }
                    className="w-full accent-violet-500"
                />
                <span className="text-xs text-zinc-500">{borderWidth}px</span>
            </div>

            {borderWidth > 0 && (
                <div>
                    <label className="settings-label">Border Color</label>
                    <input
                        type="color"
                        value={borderColor || "#ffffff"}
                        onChange={(e) =>
                            setProp((props: AvatarProps) => (props.borderColor = e.target.value))
                        }
                        className="w-full h-10 rounded-lg cursor-pointer bg-transparent border-0"
                    />
                </div>
            )}
        </div>
    );
};

Avatar.craft = {
    props: {
        src: "",
        alt: "Avatar",
        initials: "AB",
        size: 64,
        backgroundColor: "#7c3aed",
        textColor: "#ffffff",
        borderRadius: 50,
        borderWidth: 0,
        borderColor: "#ffffff",
    },
    related: {
        settings: AvatarSettings,
    },
    displayName: "Avatar",
};
