"use client";

import React, { useCallback } from "react";
import { useNode } from "@craftjs/core";

interface EventHeaderProps {
    backgroundColor?: string;
    logoText?: string;
    navItems?: string[];
    eventDate?: string;
    ctaText?: string;
}

export const EventHeader = ({
    backgroundColor = "rgba(124, 58, 237, 0.9)",
    logoText = "TechConf 2024",
    navItems = ["Schedule", "Speakers", "Tickets", "Venue"],
    eventDate = "March 15-17, 2024",
    ctaText = "Get Tickets",
}: EventHeaderProps) => {
    const {
        connectors: { connect, drag },
    } = useNode();

    const ref = useCallback(
        (node: HTMLElement | null) => {
            if (node) {
                connect(drag(node));
            }
        },
        [connect, drag]
    );

    return (
        <header
            ref={ref}
            className="py-4 px-8 backdrop-blur-md"
            style={{ backgroundColor }}
        >
            <div className="max-w-6xl mx-auto flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <span className="text-xl">🎪</span>
                    <span className="text-white font-bold text-lg">{logoText}</span>
                </div>
                <nav className="hidden md:flex items-center gap-8">
                    {navItems.map((item, i) => (
                        <a key={i} href="#" className="text-sm text-white/80 hover:text-white transition-colors font-medium">
                            {item}
                        </a>
                    ))}
                </nav>
                <div className="flex items-center gap-4">
                    <span className="text-white/80 text-sm hidden lg:block">📅 {eventDate}</span>
                    <button className="px-5 py-2 bg-white text-violet-600 text-sm font-bold rounded-lg hover:bg-white/90 transition-colors">
                        {ctaText}
                    </button>
                </div>
            </div>
        </header>
    );
};

const EventHeaderSettings = () => {
    const { actions: { setProp }, props } = useNode((node) => ({
        props: node.data.props as EventHeaderProps,
    }));

    return (
        <div className="space-y-4">
            <div>
                <label className="settings-label">Event Name</label>
                <input
                    type="text"
                    value={props.logoText || ""}
                    onChange={(e) => setProp((props: EventHeaderProps) => { props.logoText = e.target.value; })}
                    className="settings-input w-full"
                />
            </div>
            <div>
                <label className="settings-label">Event Date</label>
                <input
                    type="text"
                    value={props.eventDate || ""}
                    onChange={(e) => setProp((props: EventHeaderProps) => { props.eventDate = e.target.value; })}
                    className="settings-input w-full"
                />
            </div>
            <div>
                <label className="settings-label">CTA Button Text</label>
                <input
                    type="text"
                    value={props.ctaText || ""}
                    onChange={(e) => setProp((props: EventHeaderProps) => { props.ctaText = e.target.value; })}
                    className="settings-input w-full"
                />
            </div>
            <div>
                <label className="settings-label">Navigation Items (comma-separated)</label>
                <input
                    type="text"
                    value={(props.navItems || []).join(", ")}
                    onChange={(e) => setProp((props: EventHeaderProps) => {
                        props.navItems = e.target.value.split(",").map(s => s.trim()).filter(Boolean);
                    })}
                    className="settings-input w-full"
                />
            </div>
        </div>
    );
};

EventHeader.craft = {
    displayName: "Event Header",
    props: {
        backgroundColor: "rgba(124, 58, 237, 0.9)",
        logoText: "TechConf 2024",
        navItems: ["Schedule", "Speakers", "Tickets", "Venue"],
        eventDate: "March 15-17, 2024",
        ctaText: "Get Tickets",
    },
    related: {
        settings: EventHeaderSettings,
    },
};
