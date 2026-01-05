"use client";

import React from "react";
import { PropMeta, cssVarToColor, isCssVar } from "./propTypes";
import { AlignLeft, AlignCenter, AlignRight, AlignJustify, Bold, Type } from "lucide-react";

interface PropFieldRendererProps {
    propKey: string;
    meta: PropMeta;
    value: unknown;
    onChange: (value: unknown) => void;
}

export const PropFieldRenderer: React.FC<PropFieldRendererProps> = ({
    propKey,
    meta,
    value,
    onChange,
}) => {
    const renderField = () => {
        switch (meta.type) {
            case 'text':
                return (
                    <input
                        type="text"
                        value={(value as string) || ""}
                        onChange={(e) => onChange(e.target.value)}
                        className="settings-input w-full"
                        placeholder={meta.placeholder}
                    />
                );

            case 'textarea':
                return (
                    <textarea
                        value={(value as string) || ""}
                        onChange={(e) => onChange(e.target.value)}
                        className="settings-input w-full h-20 resize-none"
                        placeholder={meta.placeholder}
                    />
                );

            case 'number':
                return (
                    <input
                        type="number"
                        value={(value as number) ?? ""}
                        onChange={(e) => onChange(parseFloat(e.target.value) || 0)}
                        className="settings-input w-full"
                        min={meta.min}
                        max={meta.max}
                        step={meta.step}
                    />
                );

            case 'range':
                return (
                    <div className="flex items-center gap-3">
                        <input
                            type="range"
                            value={(value as number) ?? meta.min ?? 0}
                            onChange={(e) => onChange(parseInt(e.target.value))}
                            className="flex-1"
                            min={meta.min ?? 0}
                            max={meta.max ?? 100}
                            step={meta.step ?? 1}
                        />
                        <span className="text-xs opacity-60 w-12 text-right">
                            {value as number ?? meta.min ?? 0}px
                        </span>
                    </div>
                );

            case 'color':
                const displayColor = isCssVar(value as string) ? cssVarToColor(value as string) : (value as string) || "#000000";
                return (
                    <div className="flex flex-col gap-2">
                        <div className="flex items-center gap-2">
                            <input
                                type="color"
                                value={displayColor}
                                onChange={(e) => onChange(e.target.value)}
                                className="w-10 h-10 rounded-lg cursor-pointer border-0 p-0 overflow-hidden"
                            />
                            <input
                                type="text"
                                value={(value as string) || ""}
                                onChange={(e) => onChange(e.target.value)}
                                className="settings-input flex-1"
                                placeholder="#000000 or var(--color)"
                            />
                        </div>
                        {isCssVar(value as string) && (
                            <div className="text-[10px] opacity-60 flex items-center gap-1">
                                <span className="w-2 h-2 rounded-full" style={{ backgroundColor: displayColor }} />
                                Maps to: {value as string}
                            </div>
                        )}
                    </div>
                );

            case 'fontSize':
                return (
                    <div className="flex items-center gap-2">
                        <Type size={14} className="opacity-60" />
                        <input
                            type="number"
                            value={(value as number) ?? ""}
                            onChange={(e) => onChange(parseFloat(e.target.value) || 0)}
                            className="settings-input flex-1"
                            placeholder="16"
                        />
                        <span className="text-xs opacity-60">px</span>
                    </div>
                );

            case 'fontWeight':
                const weights = [
                    { label: 'Thin', value: '100' },
                    { label: 'Extra Light', value: '200' },
                    { label: 'Light', value: '300' },
                    { label: 'Regular', value: '400' },
                    { label: 'Medium', value: '500' },
                    { label: 'Semi Bold', value: '600' },
                    { label: 'Bold', value: '700' },
                    { label: 'Extra Bold', value: '800' },
                    { label: 'Black', value: '900' },
                ];
                return (
                    <select
                        value={(value as string) || "400"}
                        onChange={(e) => onChange(e.target.value)}
                        className="settings-input w-full"
                    >
                        {weights.map((w) => (
                            <option key={w.value} value={w.value}>{w.label}</option>
                        ))}
                    </select>
                );

            case 'textAlign':
                return (
                    <div className="flex rounded-lg overflow-hidden border border-zinc-700">
                        {[
                            { value: 'left', icon: AlignLeft },
                            { value: 'center', icon: AlignCenter },
                            { value: 'right', icon: AlignRight },
                            { value: 'justify', icon: AlignJustify },
                        ].map((btn) => (
                            <button
                                key={btn.value}
                                onClick={() => onChange(btn.value)}
                                className={`flex-1 p-2 flex justify-center transition-colors ${value === btn.value ? 'bg-violet-600 text-white' : 'hover:bg-white/5 opacity-60'
                                    }`}
                            >
                                <btn.icon size={16} />
                            </button>
                        ))}
                    </div>
                );

            case 'buttonVariant':
                const variants = [
                    { label: 'Solid', value: 'solid' },
                    { label: 'Outline', value: 'outline' },
                    { label: 'Ghost', value: 'ghost' },
                    { label: 'Link', value: 'link' },
                ];
                return (
                    <div className="grid grid-cols-2 gap-2">
                        {variants.map((v) => (
                            <button
                                key={v.value}
                                onClick={() => onChange(v.value)}
                                className={`text-xs p-2 rounded border transition-all ${value === v.value
                                        ? 'bg-violet-600 border-violet-500 text-white'
                                        : 'border-zinc-700 hover:border-zinc-500 opacity-60'
                                    }`}
                            >
                                {v.label}
                            </button>
                        ))}
                    </div>
                );

            case 'select':
                return (
                    <select
                        value={(value as string) || ""}
                        onChange={(e) => onChange(e.target.value)}
                        className="settings-input w-full"
                    >
                        {meta.options?.map((opt) => (
                            <option key={opt.value} value={opt.value}>
                                {opt.label}
                            </option>
                        ))}
                    </select>
                );

            case 'toggle':
                return (
                    <button
                        type="button"
                        onClick={() => onChange(!value)}
                        className={`relative w-12 h-6 rounded-full transition-colors ${value ? 'bg-violet-500' : 'bg-zinc-600'
                            }`}
                    >
                        <div
                            className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-transform ${value ? 'left-7' : 'left-1'
                                }`}
                        />
                    </button>
                );

            case 'image':
                return (
                    <div className="space-y-2">
                        <input
                            type="text"
                            value={(value as string) || ""}
                            onChange={(e) => onChange(e.target.value)}
                            className="settings-input w-full"
                            placeholder={meta.placeholder || "https://example.com/image.jpg"}
                        />
                        {typeof value === 'string' && value && (
                            <div className="relative rounded-lg overflow-hidden h-24 bg-zinc-800">
                                <img
                                    src={value}
                                    alt="Preview"
                                    className="w-full h-full object-cover"
                                    onError={(e) => {
                                        (e.target as HTMLImageElement).style.display = 'none';
                                    }}
                                />
                            </div>
                        )}
                    </div>
                );

            case 'spacing':
                return (
                    <div className="grid grid-cols-2 gap-2">
                        <div>
                            <label className="text-xs opacity-60">Top</label>
                            <input
                                type="number"
                                value={((value as Record<string, number>)?.top) ?? 0}
                                onChange={(e) => onChange({ ...(value as object), top: parseInt(e.target.value) })}
                                className="settings-input w-full"
                            />
                        </div>
                        <div>
                            <label className="text-xs opacity-60">Right</label>
                            <input
                                type="number"
                                value={((value as Record<string, number>)?.right) ?? 0}
                                onChange={(e) => onChange({ ...(value as object), right: parseInt(e.target.value) })}
                                className="settings-input w-full"
                            />
                        </div>
                        <div>
                            <label className="text-xs opacity-60">Bottom</label>
                            <input
                                type="number"
                                value={((value as Record<string, number>)?.bottom) ?? 0}
                                onChange={(e) => onChange({ ...(value as object), bottom: parseInt(e.target.value) })}
                                className="settings-input w-full"
                            />
                        </div>
                        <div>
                            <label className="text-xs opacity-60">Left</label>
                            <input
                                type="number"
                                value={((value as Record<string, number>)?.left) ?? 0}
                                onChange={(e) => onChange({ ...(value as object), left: parseInt(e.target.value) })}
                                className="settings-input w-full"
                            />
                        </div>
                    </div>
                );

            default:
                return (
                    <input
                        type="text"
                        value={String(value || "")}
                        onChange={(e) => onChange(e.target.value)}
                        className="settings-input w-full"
                    />
                );
        }
    };

    return (
        <div className="space-y-1.5">
            <label className="settings-label flex items-center justify-between">
                <span>{meta.label}</span>
                {meta.description && (
                    <span className="text-xs opacity-40" title={meta.description}>ℹ️</span>
                )}
            </label>
            {renderField()}
        </div>
    );
};
