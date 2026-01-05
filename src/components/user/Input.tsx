"use client";

import React, { useCallback } from "react";
import { useNode } from "@craftjs/core";

interface InputProps {
    placeholder: string;
    label: string;
    type: "text" | "email" | "password" | "number" | "tel";
    backgroundColor: string;
    textColor: string;
    borderColor: string;
    borderRadius: number;
    required: boolean;
    fullWidth: boolean;
}

export const Input = ({
    placeholder = "Enter text...",
    label = "Label",
    type = "text",
    backgroundColor = "var(--section-card-bg)",
    textColor = "var(--section-text)",
    borderColor = "var(--section-text-muted)",
    borderRadius = 8,
    required = false,
    fullWidth = true,
}: Partial<InputProps>) => {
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
            className={`transition-all duration-200 craft-node ${fullWidth ? "w-full" : "w-auto"} ${selected ? "outline outline-2 outline-violet-500 outline-offset-2" : ""
                }`}
        >
            {label && (
                <label className="block text-sm font-medium mb-2" style={{ color: textColor }}>
                    {label}
                    {required && <span className="text-red-500 ml-1">*</span>}
                </label>
            )}
            <input
                type={type}
                placeholder={placeholder}
                className="w-full px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-violet-500 transition-all"
                style={{
                    backgroundColor,
                    color: textColor,
                    border: `1px solid ${borderColor}`,
                    borderRadius: `${borderRadius}px`,
                }}
                readOnly
            />
        </div>
    );
};

const InputSettings = () => {
    const {
        actions: { setProp },
        placeholder,
        label,
        type,
        backgroundColor,
        textColor,
        borderColor,
        borderRadius,
        required,
        fullWidth,
    } = useNode((node) => ({
        placeholder: node.data.props.placeholder,
        label: node.data.props.label,
        type: node.data.props.type,
        backgroundColor: node.data.props.backgroundColor,
        textColor: node.data.props.textColor,
        borderColor: node.data.props.borderColor,
        borderRadius: node.data.props.borderRadius,
        required: node.data.props.required,
        fullWidth: node.data.props.fullWidth,
    }));

    return (
        <div className="space-y-4">
            <div>
                <label className="settings-label">
                    Label
                </label>
                <input
                    type="text"
                    value={label}
                    onChange={(e) =>
                        setProp((props: InputProps) => (props.label = e.target.value))
                    }
                    className="settings-input w-full"
                />
            </div>

            <div>
                <label className="settings-label">
                    Placeholder
                </label>
                <input
                    type="text"
                    value={placeholder}
                    onChange={(e) =>
                        setProp((props: InputProps) => (props.placeholder = e.target.value))
                    }
                    className="settings-input w-full"
                />
            </div>

            <div>
                <label className="settings-label">
                    Input Type
                </label>
                <select
                    value={type}
                    onChange={(e) =>
                        setProp((props: InputProps) => (props.type = e.target.value as InputProps["type"]))
                    }
                    className="settings-select w-full"
                >
                    <option value="text">Text</option>
                    <option value="email">Email</option>
                    <option value="password">Password</option>
                    <option value="number">Number</option>
                    <option value="tel">Phone</option>
                </select>
            </div>

            <div>
                <label className="settings-label">
                    Background Color
                </label>
                <input
                    type="color"
                    value={backgroundColor}
                    onChange={(e) =>
                        setProp((props: InputProps) => (props.backgroundColor = e.target.value))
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
                        setProp((props: InputProps) => (props.textColor = e.target.value))
                    }
                    className="w-full h-10 rounded-lg cursor-pointer bg-transparent border-0"
                />
            </div>

            <div>
                <label className="settings-label">
                    Border Color
                </label>
                <input
                    type="color"
                    value={borderColor}
                    onChange={(e) =>
                        setProp((props: InputProps) => (props.borderColor = e.target.value))
                    }
                    className="w-full h-10 rounded-lg cursor-pointer bg-transparent border-0"
                />
            </div>

            <div>
                <label className="settings-label">
                    Border Radius
                </label>
                <input
                    type="range"
                    min={0}
                    max={20}
                    value={borderRadius}
                    onChange={(e) =>
                        setProp((props: InputProps) => (props.borderRadius = parseInt(e.target.value)))
                    }
                    className="w-full accent-violet-500"
                />
                <span className="text-xs text-zinc-500">{borderRadius}px</span>
            </div>

            <div className="flex items-center gap-3">
                <input
                    type="checkbox"
                    id="required"
                    checked={required}
                    onChange={(e) =>
                        setProp((props: InputProps) => (props.required = e.target.checked))
                    }
                    className="w-4 h-4 accent-violet-500"
                />
                <label htmlFor="required" className="settings-label mb-0">
                    Required
                </label>
            </div>

            <div className="flex items-center gap-3">
                <input
                    type="checkbox"
                    id="fullWidth"
                    checked={fullWidth}
                    onChange={(e) =>
                        setProp((props: InputProps) => (props.fullWidth = e.target.checked))
                    }
                    className="w-4 h-4 accent-violet-500"
                />
                <label htmlFor="fullWidth" className="settings-label mb-0">
                    Full Width
                </label>
            </div>
        </div>
    );
};

Input.craft = {
    props: {
        placeholder: "Enter text...",
        label: "Label",
        type: "text",
        backgroundColor: "var(--section-card-bg)",
        textColor: "var(--section-text)",
        borderColor: "var(--section-text-muted)",
        borderRadius: 8,
        required: false,
        fullWidth: true,
    },
    related: {
        settings: InputSettings,
    },
    displayName: "Input",
};
