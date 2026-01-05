"use client";

import React, { useCallback } from "react";
import { useNode } from "@craftjs/core";
import { createUniversalSettings, commonPropMeta, PROP_GROUPS } from "../editor/settings";
import { useAnimation, UseAnimationProps } from "../../hooks/useAnimation";

interface VideoProps {
    url: string;
    borderRadius: number;
    aspectRatio: "16/9" | "4/3" | "1/1";
}

interface FullVideoProps extends VideoProps, UseAnimationProps { }

const getEmbedUrl = (url: string): string => {
    // YouTube
    const youtubeMatch = url.match(
        /(?:youtube\.com\/(?:watch\?v=|embed\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/
    );
    if (youtubeMatch) {
        return `https://www.youtube.com/embed/${youtubeMatch[1]}`;
    }

    // Vimeo
    const vimeoMatch = url.match(/vimeo\.com\/(?:video\/)?(\d+)/);
    if (vimeoMatch) {
        return `https://player.vimeo.com/video/${vimeoMatch[1]}`;
    }

    return url;
};

export const Video = ({
    url = "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    borderRadius = 12,
    aspectRatio = "16/9",
    ...animationProps
}: Partial<FullVideoProps>) => {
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

    const embedUrl = getEmbedUrl(url);

    return (
        <div
            ref={(node) => {
                ref(node);
                elementRef.current = node;
            }}
            className={`w-full overflow-hidden transition-all duration-200 craft-node ${animationClassName} ${selected ? "ring-2 ring-violet-500 ring-offset-2" : ""
                }`}
            style={{
                borderRadius: `${borderRadius}px`,
                aspectRatio,
                ...animationStyles
            }}
        >
            <iframe
                src={embedUrl}
                className="w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                title="Embedded video"
            />
        </div>
    );
};

const propMeta = {
    url: {
        type: 'text' as const,
        label: 'Video URL',
        group: PROP_GROUPS.CONTENT,
        placeholder: 'YouTube or Vimeo URL',
    },
    aspectRatio: {
        type: 'select' as const,
        label: 'Aspect Ratio',
        group: PROP_GROUPS.STYLE,
        options: [
            { label: '16/9', value: '16/9' },
            { label: '4/3', value: '4/3' },
            { label: '1/1', value: '1/1' },
        ],
    },
    borderRadius: commonPropMeta.borderRadius,
    ...commonPropMeta.animationProps,
};

Video.craft = {
    props: {
        url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
        borderRadius: 12,
        aspectRatio: "16/9",
    },
    related: {
        settings: createUniversalSettings(propMeta),
    },
    displayName: "Video",
};
