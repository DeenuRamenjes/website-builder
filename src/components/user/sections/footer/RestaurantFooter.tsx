"use client";

import React, { useCallback } from "react";
import { useNode } from "@craftjs/core";

interface RestaurantFooterProps {
    backgroundColor?: string;
    logoText?: string;
    openingHours?: { day: string; hours: string }[];
    location?: string;
    phone?: string;
}

export const RestaurantFooter = ({
    backgroundColor = "#1a1a1a",
    logoText = "La Maison",
    openingHours = [
        { day: "Mon - Thu", hours: "5PM - 10PM" },
        { day: "Fri - Sat", hours: "5PM - 11PM" },
        { day: "Sunday", hours: "4PM - 9PM" },
    ],
    location = "456 Culinary Street, New York, NY 10012",
    phone = "(212) 555-0123",
}: RestaurantFooterProps) => {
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
        <footer
            ref={ref}
            className="py-16 px-8 border-t border-white/5"
            style={{ backgroundColor }}
        >
            <div className="max-w-6xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-16 items-start mb-12">
                    <div className="text-center md:text-left">
                        <div className="flex items-center justify-center md:justify-start gap-2 mb-6">
                            <span className="text-2xl">🍷</span>
                            <span className="font-serif text-2xl text-white font-bold italic">{logoText}</span>
                        </div>
                        <p className="text-white/50 text-sm leading-relaxed max-w-xs mx-auto md:mx-0">
                            Dedicated to providing an unforgettable dining experience through exquisite cuisine and impeccable service.
                        </p>
                    </div>
                    <div>
                        <h4 className="font-serif text-amber-500 text-lg mb-6 text-center">Opening Hours</h4>
                        <ul className="space-y-3">
                            {openingHours.map((item, i) => (
                                <li key={i} className="flex justify-between text-sm border-b border-white/5 pb-2">
                                    <span className="text-white/70">{item.day}</span>
                                    <span className="text-white font-medium">{item.hours}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div className="text-center md:text-right">
                        <h4 className="font-serif text-amber-500 text-lg mb-6">Reservation</h4>
                        <div className="text-white/70 text-sm space-y-4">
                            <p>{location}</p>
                            <p className="text-xl text-white font-bold">{phone}</p>
                            <button className="px-6 py-2 border border-amber-500 text-amber-500 text-xs font-bold uppercase tracking-widest hover:bg-amber-500 hover:text-white transition-all">
                                Get Directions
                            </button>
                        </div>
                    </div>
                </div>
                <div className="pt-8 border-t border-white/5 text-center">
                    <p className="text-[10px] text-white/20 uppercase tracking-[0.2em]">
                        © 2024 {logoText} — FINE DINING & CULINARY EXCELLENCE
                    </p>
                </div>
            </div>
        </footer>
    );
};

const RestaurantFooterSettings = () => {
    const { actions: { setProp }, props } = useNode((node) => ({
        props: node.data.props as RestaurantFooterProps,
    }));

    return (
        <div className="space-y-4">
            <div>
                <label className="block text-xs font-medium mb-1.5 text-zinc-500 dark:text-zinc-400">Restaurant Name</label>
                <input
                    type="text"
                    value={props.logoText || ""}
                    onChange={(e) => setProp((props: RestaurantFooterProps) => { props.logoText = e.target.value; })}
                    className="w-full px-3 py-2 text-sm bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-lg text-zinc-900 dark:text-white"
                />
            </div>
            <div>
                <label className="settings-label">Opening Hours (JSON)</label>
                <textarea
                    value={JSON.stringify(props.openingHours, null, 2)}
                    onChange={(e) => {
                        try {
                            const parsed = JSON.parse(e.target.value);
                            setProp((props: RestaurantFooterProps) => { props.openingHours = parsed; });
                        } catch (err) { }
                    }}
                    className="settings-input w-full h-32 font-mono text-[11px]"
                />
            </div>
            <div>
                <label className="settings-label">Phone</label>
                <input
                    type="text"
                    value={props.phone || ""}
                    onChange={(e) => setProp((props: RestaurantFooterProps) => { props.phone = e.target.value; })}
                    className="settings-input w-full"
                />
            </div>
            <div>
                <label className="settings-label">Location</label>
                <input
                    type="text"
                    value={props.location || ""}
                    onChange={(e) => setProp((props: RestaurantFooterProps) => { props.location = e.target.value; })}
                    className="settings-input w-full"
                />
            </div>
        </div>
    );
};

RestaurantFooter.craft = {
    displayName: "Restaurant Footer",
    props: {
        backgroundColor: "#1a1a1a",
        logoText: "La Maison",
        openingHours: [
            { day: "Mon - Thu", hours: "5PM - 10PM" },
            { day: "Fri - Sat", hours: "5PM - 11PM" },
            { day: "Sunday", hours: "4PM - 9PM" },
        ],
        location: "456 Culinary Street, New York, NY 10012",
        phone: "(212) 555-0123",
    },
    related: {
        settings: RestaurantFooterSettings,
    },
};
