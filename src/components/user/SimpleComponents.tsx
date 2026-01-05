"use client";

import React from "react";

// Simple Container without Craft.js hooks - for use inside dynamic maps
interface SimpleContainerProps {
    backgroundColor?: string;
    padding?: number;
    borderRadius?: number;
    flexDirection?: "row" | "column";
    justifyContent?: "flex-start" | "center" | "flex-end" | "space-between" | "space-around";
    alignItems?: "flex-start" | "center" | "flex-end" | "stretch" | "baseline";
    gap?: number;
    minHeight?: number;
    border?: string;
    boxShadow?: string;
    width?: string;
    flexWrap?: "nowrap" | "wrap" | "wrap-reverse";
    style?: React.CSSProperties;
    children?: React.ReactNode;
}

export const SimpleContainer: React.FC<SimpleContainerProps> = ({
    backgroundColor = "transparent",
    padding = 0,
    borderRadius = 0,
    flexDirection = "column",
    justifyContent = "flex-start",
    alignItems = "stretch",
    gap = 0,
    minHeight = 0,
    border = "none",
    boxShadow = "none",
    width = "auto",
    flexWrap = "nowrap",
    style = {},
    children,
}) => {
    return (
        <div
            style={{
                backgroundColor,
                padding: `${padding}px`,
                borderRadius: `${borderRadius}px`,
                display: "flex",
                flexDirection,
                justifyContent,
                alignItems,
                gap: `${gap}px`,
                minHeight: minHeight > 0 ? `${minHeight}px` : undefined,
                border,
                boxShadow,
                width,
                flexWrap,
                ...style,
            }}
        >
            {children}
        </div>
    );
};

// Simple Text without Craft.js hooks - for use inside dynamic maps
interface SimpleTextProps {
    text?: string;
    fontSize?: number;
    fontWeight?: string;
    color?: string;
    textAlign?: "left" | "center" | "right" | "justify";
    lineHeight?: number;
    italic?: boolean;
}

export const SimpleText: React.FC<SimpleTextProps> = ({
    text = "",
    fontSize = 16,
    fontWeight = "400",
    color = "inherit",
    textAlign = "left",
    lineHeight = 1.5,
    italic = false,
}) => {
    return (
        <p
            style={{
                fontSize: `${fontSize}px`,
                fontWeight,
                color,
                textAlign,
                lineHeight,
                fontStyle: italic ? "italic" : "normal",
                margin: 0,
            }}
        >
            {text}
        </p>
    );
};

// Simple Image without Craft.js hooks - for use inside dynamic maps
interface SimpleImageProps {
    src?: string;
    alt?: string;
    width?: string;
    height?: string;
    borderRadius?: number;
    objectFit?: "cover" | "contain" | "fill" | "none" | "scale-down";
}

export const SimpleImage: React.FC<SimpleImageProps> = ({
    src = "",
    alt = "",
    width = "100%",
    height = "auto",
    borderRadius = 0,
    objectFit = "cover",
}) => {
    if (!src) return null;
    return (
        // eslint-disable-next-line @next/next/no-img-element
        <img
            src={src}
            alt={alt}
            style={{
                width,
                height,
                borderRadius: `${borderRadius}px`,
                objectFit,
            }}
        />
    );
};

// Simple Badge without Craft.js hooks - for use inside dynamic maps
interface SimpleBadgeProps {
    text?: string;
    backgroundColor?: string;
    textColor?: string;
    fontSize?: number;
    borderRadius?: number;
}

export const SimpleBadge: React.FC<SimpleBadgeProps> = ({
    text = "",
    backgroundColor = "#7c3aed",
    textColor = "#ffffff",
    fontSize = 12,
    borderRadius = 9999,
}) => {
    return (
        <span
            style={{
                display: "inline-block",
                backgroundColor,
                color: textColor,
                fontSize: `${fontSize}px`,
                fontWeight: 600,
                padding: "4px 12px",
                borderRadius: `${borderRadius}px`,
            }}
        >
            {text}
        </span>
    );
};

// Simple Icon without Craft.js hooks - for use inside dynamic maps
import * as LucideIcons from "lucide-react";

interface SimpleIconProps {
    name?: string;
    size?: number;
    color?: string;
}

export const SimpleIcon: React.FC<SimpleIconProps> = ({
    name = "Star",
    size = 24,
    color = "currentColor",
}) => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const IconComponent = (LucideIcons as any)[name];
    if (!IconComponent) return null;
    return <IconComponent size={size} color={color} />;
};

// Simple Avatar without Craft.js hooks - for use inside dynamic maps
interface SimpleAvatarProps {
    initials?: string;
    src?: string;
    size?: number;
    backgroundColor?: string;
    textColor?: string;
}

export const SimpleAvatar: React.FC<SimpleAvatarProps> = ({
    initials = "",
    src,
    size = 40,
    backgroundColor = "#7c3aed",
    textColor = "#ffffff",
}) => {
    if (src) {
        return (
            // eslint-disable-next-line @next/next/no-img-element
            <img
                src={src}
                alt={initials}
                style={{
                    width: `${size}px`,
                    height: `${size}px`,
                    borderRadius: "50%",
                    objectFit: "cover",
                }}
            />
        );
    }
    return (
        <div
            style={{
                width: `${size}px`,
                height: `${size}px`,
                borderRadius: "50%",
                backgroundColor,
                color: textColor,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: `${size * 0.4}px`,
                fontWeight: 600,
            }}
        >
            {initials}
        </div>
    );
};

// Simple Emoji without Craft.js hooks - for use inside dynamic maps
interface SimpleEmojiProps {
    emoji?: string;
    size?: number;
}

export const SimpleEmoji: React.FC<SimpleEmojiProps> = ({
    emoji = "🎉",
    size = 48,
}) => {
    return (
        <span
            style={{
                fontSize: `${size}px`,
                lineHeight: 1,
            }}
        >
            {emoji}
        </span>
    );
};

// Simple Button without Craft.js hooks - for use inside dynamic maps
interface SimpleButtonProps {
    text?: string;
    variant?: "solid" | "outline" | "ghost";
    backgroundColor?: string;
    textColor?: string;
    fullWidth?: boolean;
}

export const SimpleButton: React.FC<SimpleButtonProps> = ({
    text = "Button",
    variant = "solid",
    backgroundColor = "#7c3aed",
    textColor = "#ffffff",
    fullWidth = false,
}) => {
    const baseStyles: React.CSSProperties = {
        padding: "12px 24px",
        borderRadius: "8px",
        fontWeight: 600,
        fontSize: "14px",
        cursor: "pointer",
        transition: "all 0.2s ease",
        width: fullWidth ? "100%" : "auto",
        border: "none",
    };

    if (variant === "outline") {
        return (
            <button style={{ ...baseStyles, backgroundColor: "transparent", border: `2px solid ${backgroundColor}`, color: backgroundColor }}>
                {text}
            </button>
        );
    }

    if (variant === "ghost") {
        return (
            <button style={{ ...baseStyles, backgroundColor: "transparent", color: backgroundColor }}>
                {text}
            </button>
        );
    }

    return (
        <button style={{ ...baseStyles, backgroundColor, color: textColor }}>
            {text}
        </button>
    );
};

// Simple Stat without Craft.js hooks - for use inside dynamic maps
interface SimpleStatProps {
    value?: string;
    label?: string;
    valueColor?: string;
    labelColor?: string;
    backgroundColor?: string;
    borderRadius?: number;
}

export const SimpleStat: React.FC<SimpleStatProps> = ({
    value = "0",
    label = "Label",
    valueColor = "#ffffff",
    labelColor = "rgba(255,255,255,0.8)",
    backgroundColor = "transparent",
    borderRadius = 0,
}) => {
    return (
        <div
            style={{
                backgroundColor,
                borderRadius: `${borderRadius}px`,
                padding: "24px 32px",
                textAlign: "center",
            }}
        >
            <div style={{ fontSize: "36px", fontWeight: 700, color: valueColor }}>{value}</div>
            <div style={{ fontSize: "14px", color: labelColor, marginTop: "8px" }}>{label}</div>
        </div>
    );
};
