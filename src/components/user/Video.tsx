"use client";

import React, { useCallback } from "react";
import { useNode } from "@craftjs/core";

interface VideoProps {
    url: string;
    borderRadius: number;
    aspectRatio: "16/9" | "4/3" | "1/1";
}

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
}: Partial<VideoProps>) => {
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

    const embedUrl = getEmbedUrl(url);

    return (
        <div
            ref={ref}
            className={`w-full overflow-hidden transition-all duration-200 craft-node ${selected ? "ring-2 ring-violet-500 ring-offset-2" : ""
                }`}
            style={{
                borderRadius: `${borderRadius}px`,
                aspectRatio,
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

const VideoSettings = () => {
    const {
        actions: { setProp },
        url,
        borderRadius,
        aspectRatio,
    } = useNode((node) => ({
        url: node.data.props.url,
        borderRadius: node.data.props.borderRadius,
        aspectRatio: node.data.props.aspectRatio,
    }));

    return (
        <div className="space-y-4">
            <div>
                <label className="settings-label">
                    Video URL
                </label>
                <input
                    type="text"
                    value={url}
                    onChange={(e) =>
                        setProp((props: VideoProps) => (props.url = e.target.value))
                    }
                    placeholder="YouTube or Vimeo URL"
                    className="settings-input w-full"
                />
                <p className="text-xs text-zinc-500 mt-1">
                    Supports YouTube and Vimeo links
                </p>
            </div>

            <div>
                <label className="settings-label">
                    Aspect Ratio
                </label>
                <div className="flex gap-2">
                    {(["16/9", "4/3", "1/1"] as const).map((ratio) => (
                        <button
                            key={ratio}
                            onClick={() =>
                                setProp((props: VideoProps) => (props.aspectRatio = ratio))
                            }
                            className={`settings-button flex-1 py-2 px-3 rounded-lg text-sm transition-colors ${aspectRatio === ratio ? "active" : ""}`}
                        >
                            {ratio}
                        </button>
                    ))}
                </div>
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
                        setProp((props: VideoProps) => (props.borderRadius = parseInt(e.target.value)))
                    }
                    className="w-full accent-violet-500"
                />
                <span className="text-xs text-zinc-500">{borderRadius}px</span>
            </div>
        </div>
    );
};

Video.craft = {
    props: {
        url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
        borderRadius: 12,
        aspectRatio: "16/9",
    },
    related: {
        settings: VideoSettings,
    },
    displayName: "Video",
};
