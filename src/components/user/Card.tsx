"use client";

import React, { useCallback } from "react";
import { useNode, Element } from "@craftjs/core";
import { Container } from "./Container";
import { Text } from "./Text";
import { Button } from "./Button";

interface CardProps {
    backgroundColor: string;
    borderRadius: number;
    shadow: "none" | "sm" | "md" | "lg" | "xl";
    padding: number;
}

export const CardTop = ({ children }: { children?: React.ReactNode }) => {
    const {
        connectors: { connect },
    } = useNode();

    const ref = useCallback(
        (node: HTMLDivElement | null) => {
            if (node) {
                connect(node);
            }
        },
        [connect]
    );

    return (
        <div ref={ref} className="w-full">
            {children}
        </div>
    );
};

CardTop.craft = {
    displayName: "Card Top",
    rules: {
        canMoveIn: () => true,
    },
};

export const CardBottom = ({ children }: { children?: React.ReactNode }) => {
    const {
        connectors: { connect },
    } = useNode();

    const ref = useCallback(
        (node: HTMLDivElement | null) => {
            if (node) {
                connect(node);
            }
        },
        [connect]
    );

    return (
        <div ref={ref} className="w-full">
            {children}
        </div>
    );
};

CardBottom.craft = {
    displayName: "Card Bottom",
    rules: {
        canMoveIn: () => true,
    },
};

export const Card = ({
    backgroundColor = "var(--section-card-bg)",
    borderRadius = 12,
    shadow = "lg",
    padding = 20,
}: Partial<CardProps>) => {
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

    const shadowClasses = {
        none: "",
        sm: "shadow-sm",
        md: "shadow-md",
        lg: "shadow-lg",
        xl: "shadow-xl",
    };

    return (
        <div
            ref={ref}
            className={`transition-all duration-200 craft-node ${shadowClasses[shadow]} ${selected ? "ring-2 ring-violet-500 ring-offset-2" : ""
                }`}
            style={{
                backgroundColor,
                borderRadius: `${borderRadius}px`,
                padding: `${padding}px`,
            }}
        >
            <Element id="card-top" is={CardTop} canvas>
                <Container backgroundColor="rgba(124, 58, 237, 0.1)" padding={15} borderRadius={8}>
                    <Text text="Card Header" fontSize={18} fontWeight="600" />
                </Container>
            </Element>
            <Element id="card-bottom" is={CardBottom} canvas>
                <Container backgroundColor="transparent" padding={15}>
                    <Text text="Card content goes here. Click to edit this text." fontSize={14} />
                    <Button text="Learn More" size="sm" variant="outline" />
                </Container>
            </Element>
        </div>
    );
};

const CardSettings = () => {
    const {
        actions: { setProp },
        backgroundColor,
        borderRadius,
        shadow,
        padding,
    } = useNode((node) => ({
        backgroundColor: node.data.props.backgroundColor,
        borderRadius: node.data.props.borderRadius,
        shadow: node.data.props.shadow,
        padding: node.data.props.padding,
    }));

    return (
        <div className="space-y-4">
            <div>
                <label className="settings-label">
                    Background Color
                </label>
                <input
                    type="color"
                    value={backgroundColor === 'var(--section-card-bg)' ? '#1a1a25' : backgroundColor}
                    onChange={(e) =>
                        setProp((props: CardProps) => (props.backgroundColor = e.target.value))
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
                    max={30}
                    value={borderRadius}
                    onChange={(e) =>
                        setProp((props: CardProps) => (props.borderRadius = parseInt(e.target.value)))
                    }
                    className="w-full accent-violet-500"
                />
                <span className="text-xs text-zinc-500">{borderRadius}px</span>
            </div>

            <div>
                <label className="settings-label">
                    Shadow
                </label>
                <select
                    value={shadow}
                    onChange={(e) =>
                        setProp((props: CardProps) => (props.shadow = e.target.value as CardProps["shadow"]))
                    }
                    className="settings-select w-full"
                >
                    <option value="none">None</option>
                    <option value="sm">Small</option>
                    <option value="md">Medium</option>
                    <option value="lg">Large</option>
                    <option value="xl">Extra Large</option>
                </select>
            </div>

            <div>
                <label className="settings-label">
                    Padding
                </label>
                <input
                    type="range"
                    min={0}
                    max={50}
                    value={padding}
                    onChange={(e) =>
                        setProp((props: CardProps) => (props.padding = parseInt(e.target.value)))
                    }
                    className="w-full accent-violet-500"
                />
                <span className="text-xs text-zinc-500">{padding}px</span>
            </div>
        </div>
    );
};

Card.craft = {
    props: {
        backgroundColor: "var(--section-card-bg)",
        borderRadius: 12,
        shadow: "lg",
        padding: 20,
    },
    related: {
        settings: CardSettings,
    },
    displayName: "Card",
};
