"use client";

import React, { useCallback } from "react";
import { useNode, Element } from "@craftjs/core";
import { createUniversalSettings, commonPropMeta, PROP_GROUPS } from "../editor/settings";
import { useAnimation, UseAnimationProps } from "../../hooks/useAnimation";
import { Container } from "./Container";
import { Text } from "./Text";
import { Button } from "./Button";

interface CardProps {
    backgroundColor: string;
    borderRadius: number;
    shadow: "none" | "sm" | "md" | "lg" | "xl";
    padding: number;
}

interface FullCardProps extends CardProps, UseAnimationProps { }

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
    ...animationProps
}: Partial<FullCardProps>) => {
    const {
        connectors: { connect, drag },
        selected,
    } = useNode((state) => ({
        selected: state.events.selected,
    }));

    const { elementRef, animationStyles, animationClassName } = useAnimation(animationProps);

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
            ref={(node) => {
                ref(node);
                elementRef.current = node;
            }}
            className={`transition-all duration-200 craft-node ${animationClassName} ${shadowClasses[shadow]} ${selected ? "ring-2 ring-violet-500 ring-offset-2" : ""
                }`}
            style={{
                backgroundColor,
                borderRadius: `${borderRadius}px`,
                padding: `${padding}px`,
                ...animationStyles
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

const propMeta = {
    backgroundColor: commonPropMeta.backgroundColor,
    borderRadius: commonPropMeta.borderRadius,
    shadow: commonPropMeta.shadow,
    padding: commonPropMeta.padding,
    ...commonPropMeta.animationProps,
};

Card.craft = {
    props: {
        backgroundColor: "var(--section-card-bg)",
        borderRadius: 12,
        shadow: "lg",
        padding: 20,
    },
    related: {
        settings: createUniversalSettings(propMeta),
    },
    displayName: "Card",
};
