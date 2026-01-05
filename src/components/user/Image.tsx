"use client";

import React, { useCallback } from "react";
import { useNode } from "@craftjs/core";
import { createUniversalSettings, commonPropMeta, PROP_GROUPS } from "../editor/settings";

interface ImageProps {
    src: string;
    alt: string;
    borderRadius: number;
    shadow: "none" | "sm" | "md" | "lg" | "xl";
    objectFit: "cover" | "contain" | "fill" | "none";
    width: string;
    height: string;
}

export const Image = ({
    src = "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=60",
    alt = "Image",
    borderRadius = 8,
    shadow = "md",
    objectFit = "cover",
    width = "100%",
    height = "200px",
}: Partial<ImageProps>) => {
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
            className={`transition-all duration-200 overflow-hidden craft-node ${shadowClasses[shadow]} ${selected ? "ring-2 ring-violet-500 ring-offset-2" : ""
                }`}
            style={{
                borderRadius: `${borderRadius}px`,
                width,
                height,
            }}
        >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
                src={src}
                alt={alt}
                className="w-full h-full"
                style={{ objectFit }}
            />
        </div>
    );
};

const propMeta = {
    src: commonPropMeta.src,
    alt: commonPropMeta.imageAlt,
    width: commonPropMeta.width,
    height: commonPropMeta.height,
    borderRadius: commonPropMeta.borderRadius,
    shadow: commonPropMeta.shadow,
    objectFit: commonPropMeta.imageFit,
};

Image.craft = {
    props: {
        src: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=60",
        alt: "Image",
        borderRadius: 8,
        shadow: "md",
        objectFit: "cover",
        width: "100%",
        height: "200px",
    },
    related: {
        settings: createUniversalSettings(propMeta),
    },
    displayName: "Image",
};
