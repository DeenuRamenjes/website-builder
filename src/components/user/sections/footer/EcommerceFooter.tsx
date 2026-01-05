"use client";

import React, { useCallback } from "react";
import { useNode } from "@craftjs/core";

interface EcommerceFooterProps {
    backgroundColor?: string;
    logoText?: string;
    categories?: string[];
    customerService?: string[];
    socials?: string[];
}

export const EcommerceFooter = ({
    backgroundColor = "#1a1a2e",
    logoText = "ShopLux",
    categories = ["Men's Fashion", "Women's Fashion", "Accessories", "Shoes", "New Arrivals"],
    customerService = ["Track Order", "Returns & Refunds", "Shipping Info", "FAQ", "Contact Us"],
    socials = ["Facebook", "Instagram", "Pinterest", "Twitter"],
}: EcommerceFooterProps) => {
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
            className="py-16 px-8 border-t border-white/10"
            style={{ backgroundColor }}
        >
            <div className="max-w-6xl mx-auto">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-12 mb-12">
                    <div className="col-span-2 md:col-span-1">
                        <div className="flex items-center gap-2 mb-6">
                            <span className="text-xl">✨</span>
                            <span className="text-white font-bold text-xl">{logoText}</span>
                        </div>
                        <p className="text-sm text-white/50 mb-6 max-w-xs">
                            Elevate your lifestyle with our premium curated collections. Quality that speaks for itself.
                        </p>
                        <div className="flex gap-4">
                            {["💳", "🅿️", "🅰️", "Ⓜ️"].map((icon, i) => (
                                <span key={i} className="text-2xl opacity-50">{icon}</span>
                            ))}
                        </div>
                    </div>
                    <div>
                        <h4 className="text-white font-bold text-sm mb-6 uppercase tracking-wider">Shop</h4>
                        <ul className="space-y-3">
                            {categories.map((cat, i) => (
                                <li key={i}>
                                    <a href="#" className="text-sm text-white/50 hover:text-white transition-colors">{cat}</a>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div>
                        <h4 className="text-white font-bold text-sm mb-6 uppercase tracking-wider">Help</h4>
                        <ul className="space-y-3">
                            {customerService.map((item, i) => (
                                <li key={i}>
                                    <a href="#" className="text-sm text-white/50 hover:text-white transition-colors">{item}</a>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div>
                        <h4 className="text-white font-bold text-sm mb-6 uppercase tracking-wider">Newsletter</h4>
                        <p className="text-sm text-white/50 mb-4">Get the latest trends and special offers directly in your inbox.</p>
                        <div className="space-y-3">
                            <input
                                type="email"
                                placeholder="Email address"
                                className="w-full px-4 py-2 text-sm rounded bg-white/5 border border-white/10 text-white outline-none focus:border-violet-500"
                            />
                            <button className="w-full py-2 bg-violet-600 text-white text-sm font-bold rounded hover:bg-violet-700 transition-colors">
                                JOIN THE LIST
                            </button>
                        </div>
                    </div>
                </div>
                <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-white/30">
                    <p>© 2024 {logoText} STORE. ALL RIGHTS RESERVED.</p>
                    <div className="flex gap-6">
                        {socials.map((s, i) => (
                            <a key={i} href="#" className="hover:text-white transition-colors font-medium uppercase tracking-widest">{s}</a>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    );
};

const EcommerceFooterSettings = () => {
    const { actions: { setProp }, props } = useNode((node) => ({
        props: node.data.props as EcommerceFooterProps,
    }));

    return (
        <div className="space-y-4">
            <div>
                <label className="settings-label">Store Name</label>
                <input
                    type="text"
                    value={props.logoText || ""}
                    onChange={(e) => setProp((props: EcommerceFooterProps) => { props.logoText = e.target.value; })}
                    className="settings-input w-full"
                />
            </div>
            <div>
                <label className="settings-label">Categories (JSON)</label>
                <textarea
                    value={JSON.stringify(props.categories, null, 2)}
                    onChange={(e) => {
                        try {
                            const parsed = JSON.parse(e.target.value);
                            setProp((props: EcommerceFooterProps) => { props.categories = parsed; });
                        } catch (err) { }
                    }}
                    className="settings-input w-full h-32 font-mono text-[11px]"
                />
            </div>
            <div>
                <label className="settings-label">Background Color</label>
                <input
                    type="text"
                    value={props.backgroundColor || ""}
                    onChange={(e) => setProp((props: EcommerceFooterProps) => { props.backgroundColor = e.target.value; })}
                    className="settings-input w-full"
                />
            </div>
        </div>
    );
};

EcommerceFooter.craft = {
    displayName: "E-commerce Footer",
    props: {
        backgroundColor: "#1a1a2e",
        logoText: "ShopLux",
        categories: ["Men's Fashion", "Women's Fashion", "Accessories", "Shoes", "New Arrivals"],
        customerService: ["Track Order", "Returns & Refunds", "Shipping Info", "FAQ", "Contact Us"],
        socials: ["Facebook", "Instagram", "Pinterest", "Twitter"],
    },
    related: {
        settings: EcommerceFooterSettings,
    },
};
