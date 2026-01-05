"use client";

import React, { useState, useEffect } from "react";
import { useEditor } from "@craftjs/core";
import { X, Type } from "lucide-react";
import { useTheme } from "../ThemeProvider";

interface DesignSidebarProps {
    onClose: () => void;
    designSettings?: DesignSettings;
    onDesignChange?: (settings: DesignSettings) => void;
}

export interface DesignSettings {
    font: string;
}

// Default settings
export const defaultDesignSettings: DesignSettings = {
    font: "Inter",
};

// Google Fonts options with proper CSS values
const fontOptions = [
    // Sans-serif fonts
    { name: "Inter", value: "Inter", css: "'Inter', sans-serif" },
    { name: "Roboto", value: "Roboto", css: "'Roboto', sans-serif" },
    { name: "Open Sans", value: "Open Sans", css: "'Open Sans', sans-serif" },
    { name: "Josefin Sans", value: "Josefin Sans", css: "'Josefin Sans', sans-serif" },
    { name: "Lato", value: "Lato", css: "'Lato', sans-serif" },
    { name: "Montserrat", value: "Montserrat", css: "'Montserrat', sans-serif" },
    { name: "Poppins", value: "Poppins", css: "'Poppins', sans-serif" },
    { name: "Nunito", value: "Nunito", css: "'Nunito', sans-serif" },
    { name: "Raleway", value: "Raleway", css: "'Raleway', sans-serif" },
    { name: "Ubuntu", value: "Ubuntu", css: "'Ubuntu', sans-serif" },
    { name: "Quicksand", value: "Quicksand", css: "'Quicksand', sans-serif" },
    { name: "Work Sans", value: "Work Sans", css: "'Work Sans', sans-serif" },
    { name: "DM Sans", value: "DM Sans", css: "'DM Sans', sans-serif" },
    { name: "Outfit", value: "Outfit", css: "'Outfit', sans-serif" },
    { name: "Space Grotesk", value: "Space Grotesk", css: "'Space Grotesk', sans-serif" },
    { name: "Plus Jakarta Sans", value: "Plus Jakarta Sans", css: "'Plus Jakarta Sans', sans-serif" },
    { name: "Manrope", value: "Manrope", css: "'Manrope', sans-serif" },
    { name: "Sora", value: "Sora", css: "'Sora', sans-serif" },
    { name: "Rubik", value: "Rubik", css: "'Rubik', sans-serif" },
    { name: "Lexend", value: "Lexend", css: "'Lexend', sans-serif" },
    { name: "Figtree", value: "Figtree", css: "'Figtree', sans-serif" },
    // Serif fonts
    { name: "Playfair Display", value: "Playfair Display", css: "'Playfair Display', serif" },
    { name: "Merriweather", value: "Merriweather", css: "'Merriweather', serif" },
    { name: "Lora", value: "Lora", css: "'Lora', serif" },
    { name: "Libre Baskerville", value: "Libre Baskerville", css: "'Libre Baskerville', serif" },
    { name: "Cormorant Garamond", value: "Cormorant Garamond", css: "'Cormorant Garamond', serif" },
    { name: "Crimson Text", value: "Crimson Text", css: "'Crimson Text', serif" },
    { name: "EB Garamond", value: "EB Garamond", css: "'EB Garamond', serif" },
    { name: "Bitter", value: "Bitter", css: "'Bitter', serif" },
    // Monospace fonts
    { name: "Source Code Pro", value: "Source Code Pro", css: "'Source Code Pro', monospace" },
    { name: "Fira Code", value: "Fira Code", css: "'Fira Code', monospace" },
    { name: "JetBrains Mono", value: "JetBrains Mono", css: "'JetBrains Mono', monospace" },
    { name: "IBM Plex Mono", value: "IBM Plex Mono", css: "'IBM Plex Mono', monospace" },
    // Display fonts
    { name: "Bebas Neue", value: "Bebas Neue", css: "'Bebas Neue', sans-serif" },
    { name: "Anton", value: "Anton", css: "'Anton', sans-serif" },
    { name: "Oswald", value: "Oswald", css: "'Oswald', sans-serif" },
    { name: "Archivo Black", value: "Archivo Black", css: "'Archivo Black', sans-serif" },
];

export const DesignSidebar = ({ onClose, designSettings, onDesignChange }: DesignSidebarProps) => {
    const { theme } = useTheme();
    const isDark = theme === "dark";

    const [selectedFont, setSelectedFont] = useState(designSettings?.font || defaultDesignSettings.font);

    // Update local state when props change
    useEffect(() => {
        if (designSettings?.font) {
            setSelectedFont(designSettings.font);
        }
    }, [designSettings]);

    // Apply font to the page
    const applyFont = (fontName: string) => {
        const fontOption = fontOptions.find(f => f.name === fontName);
        if (!fontOption) return;

        // Load Google Font dynamically
        const linkId = 'design-google-font';
        let linkEl = document.getElementById(linkId) as HTMLLinkElement;
        if (!linkEl) {
            linkEl = document.createElement('link');
            linkEl.id = linkId;
            linkEl.rel = 'stylesheet';
            document.head.appendChild(linkEl);
        }
        linkEl.href = `https://fonts.googleapis.com/css2?family=${fontName.replace(/ /g, '+')}:wght@300;400;500;600;700&display=swap`;

        // Apply to CSS variable
        document.documentElement.style.setProperty('--font-family', fontOption.css);

        // Apply to canvas directly
        const canvas = document.querySelector('.canvas-area');
        if (canvas) {
            (canvas as HTMLElement).style.fontFamily = fontOption.css;
        }

        // Apply to all elements in the canvas
        const frame = document.querySelector('[data-cy="frame"]') || document.querySelector('.craftjs-renderer');
        if (frame) {
            (frame as HTMLElement).style.fontFamily = fontOption.css;
            // Also apply to all children
            frame.querySelectorAll('*').forEach(el => {
                (el as HTMLElement).style.fontFamily = fontOption.css;
            });
        }
    };

    const handleFontChange = (fontName: string) => {
        setSelectedFont(fontName);
        applyFont(fontName);
        onDesignChange?.({ font: fontName });
    };

    // Apply initial font on mount
    useEffect(() => {
        applyFont(selectedFont);
    }, []);

    // Theme-aware classes
    const bgClass = isDark ? "bg-zinc-900" : "bg-white";
    const borderClass = isDark ? "border-zinc-800" : "border-zinc-200";
    const textClass = isDark ? "text-white" : "text-zinc-900";
    const mutedTextClass = isDark ? "text-zinc-400" : "text-zinc-600";
    const inputBgClass = isDark ? "bg-zinc-800 border-zinc-700" : "bg-zinc-100 border-zinc-300";
    const inputTextClass = isDark ? "text-white" : "text-zinc-900";
    const hoverBgClass = isDark ? "hover:bg-zinc-800" : "hover:bg-zinc-100";

    const currentFontOption = fontOptions.find(f => f.name === selectedFont);

    return (
        <div className={`h-full flex flex-col ${bgClass}`}>
            {/* Header */}
            <div className={`p-4 border-b ${borderClass} flex items-center justify-between`}>
                <div className="flex items-center gap-2">
                    <Type size={16} className="text-violet-500" />
                    <h2 className={`${textClass} font-semibold text-sm`}>Typography</h2>
                </div>
                <button
                    onClick={onClose}
                    className={`p-1 ${mutedTextClass} hover:text-white rounded transition-colors`}
                >
                    <X size={16} />
                </button>
            </div>

            {/* Font Selector */}
            <div className="p-4 space-y-4">
                <div>
                    <label className={`text-xs ${mutedTextClass} block mb-2`}>Font Family</label>
                    <div className="space-y-1 max-h-[300px] overflow-y-auto">
                        {fontOptions.map((font) => (
                            <button
                                key={font.name}
                                onClick={() => handleFontChange(font.name)}
                                className={`w-full text-left px-3 py-2 rounded-lg transition-all ${selectedFont === font.name
                                    ? "bg-violet-600 text-white"
                                    : `${textClass} ${hoverBgClass}`
                                    }`}
                                style={{ fontFamily: font.css }}
                            >
                                <span className="text-sm">{font.name}</span>
                            </button>
                        ))}
                    </div>
                </div>

                {/* Preview */}
                <div className={`border-t ${borderClass} pt-4`}>
                    <label className={`text-xs ${mutedTextClass} block mb-3`}>Preview</label>
                    <div
                        className={`p-4 rounded-lg ${isDark ? "bg-zinc-800" : "bg-zinc-100"}`}
                        style={{ fontFamily: currentFontOption?.css }}
                    >
                        <p className={`text-xl font-bold ${textClass} mb-2`}>Heading Text</p>
                        <p className={`text-base ${textClass} mb-2`}>Body text example</p>
                        <p className={`text-sm ${mutedTextClass}`}>
                            The quick brown fox jumps over the lazy dog.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};
