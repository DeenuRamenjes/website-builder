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
                    <div className="relative group">
                        <input
                            type="text"
                            value={(value as string) || ""}
                            onChange={(e) => onChange(e.target.value)}
                            className="settings-input w-full pr-8"
                            placeholder={meta.placeholder}
                        />
                        <Type size={12} className="absolute right-3 top-1/2 -translate-y-1/2 opacity-20 group-focus-within:opacity-40 transition-opacity" />
                    </div>
                );

            case 'textarea':
                return (
                    <textarea
                        value={(value as string) || ""}
                        onChange={(e) => onChange(e.target.value)}
                        className="settings-input w-full h-24 resize-none leading-relaxed"
                        placeholder={meta.placeholder}
                    />
                );

            case 'number':
                return (
                    <div className="flex items-center gap-2">
                        <input
                            type="number"
                            value={(value as number) ?? ""}
                            onChange={(e) => onChange(parseFloat(e.target.value) || 0)}
                            className="settings-input flex-1"
                            min={meta.min}
                            max={meta.max}
                            step={meta.step}
                        />
                        <span className="text-[10px] font-bold opacity-30 uppercase">Val</span>
                    </div>
                );

            case 'range':
                return (
                    <div className="space-y-3">
                        <div className="flex items-center justify-between gap-3">
                            <input
                                type="range"
                                value={(value as number) ?? meta.min ?? 0}
                                onChange={(e) => onChange(parseInt(e.target.value))}
                                className="flex-1 accent-[var(--editor-accent)] h-1.5 rounded-full bg-[var(--editor-border)] appearance-none cursor-pointer"
                                min={meta.min ?? 0}
                                max={meta.max ?? 100}
                                step={meta.step ?? 1}
                            />
                            <div className="bg-[var(--editor-input-bg)] border border-[var(--editor-border)] px-2 py-1 rounded-md min-w-[44px] text-center">
                                <span className="text-[10px] font-bold tabular-nums">
                                    {value as number ?? meta.min ?? 0}
                                </span>
                                <span className="text-[8px] opacity-40 ml-0.5">px</span>
                            </div>
                        </div>
                    </div>
                );

            case 'color':
                const displayColor = isCssVar(value as string) ? cssVarToColor(value as string) : (value as string) || "#000000";
                return (
                    <div className="space-y-2">
                        <div className="flex items-center gap-2">
                            <div className="relative group/color">
                                <input
                                    type="color"
                                    value={displayColor}
                                    onChange={(e) => onChange(e.target.value)}
                                    className="w-10 h-10 rounded-xl cursor-pointer border-2 border-[var(--editor-border)] p-0 opacity-0 absolute inset-0 z-10"
                                />
                                <div
                                    className="w-10 h-10 rounded-xl border-2 border-[var(--editor-border)] shadow-sm transition-transform group-hover/color:scale-105"
                                    style={{ backgroundColor: displayColor }}
                                />
                            </div>
                            <div className="flex-1 relative group">
                                <input
                                    type="text"
                                    value={(value as string) || ""}
                                    onChange={(e) => onChange(e.target.value)}
                                    className="settings-input w-full font-mono text-[10px]"
                                    placeholder="#000000"
                                />
                                <div className="absolute right-3 top-1/2 -translate-y-1/2 opacity-20 text-[10px] font-bold">HEX</div>
                            </div>
                        </div>
                        {isCssVar(value as string) && (
                            <div className="flex items-center gap-2 px-2 py-1 bg-[var(--editor-input-bg)] border border-[var(--editor-border)] rounded-lg">
                                <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: displayColor }} />
                                <span className="text-[9px] font-bold opacity-40 uppercase truncate">{value as string}</span>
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
                    <div className="flex p-1 bg-[var(--editor-input-bg)] rounded-xl border border-[var(--editor-border)]">
                        {[
                            { value: 'left', icon: AlignLeft },
                            { value: 'center', icon: AlignCenter },
                            { value: 'right', icon: AlignRight },
                            { value: 'justify', icon: AlignJustify },
                        ].map((btn) => (
                            <button
                                key={btn.value}
                                onClick={() => onChange(btn.value)}
                                className={`flex-1 flex justify-center py-2 rounded-lg transition-all ${value === btn.value
                                        ? 'bg-[var(--editor-bg)] text-[var(--editor-accent)] shadow-sm border border-[var(--editor-border)]'
                                        : 'text-[var(--editor-text-muted)] hover:text-[var(--editor-text)] hover:bg-[var(--editor-hover)]'
                                    }`}
                            >
                                <btn.icon size={14} />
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
                                className={`text-[10px] font-bold uppercase tracking-wider py-2.5 rounded-xl border transition-all ${value === v.value
                                        ? 'bg-[var(--editor-accent)] border-[var(--editor-accent)] text-white shadow-lg shadow-[var(--editor-accent)]/20'
                                        : 'bg-[var(--editor-input-bg)] border-[var(--editor-border)] text-[var(--editor-text-muted)] hover:border-[var(--editor-border-strong)]'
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
                        className={`relative w-10 h-5 rounded-full transition-all duration-300 border ${value
                                ? 'bg-[var(--editor-accent)] border-[var(--editor-accent)]'
                                : 'bg-[var(--editor-input-bg)] border-[var(--editor-border)]'
                            }`}
                    >
                        <div
                            className={`absolute top-1/2 -translate-y-1/2 w-3 h-3 rounded-full shadow-sm transition-all duration-300 ${value
                                    ? 'left-6 bg-white'
                                    : 'left-1 bg-[var(--editor-text-muted)] opacity-60'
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
        <div className="space-y-2">
            <label className="flex items-center justify-between px-1">
                <span className="text-[10px] uppercase font-bold tracking-widest opacity-40">{meta.label}</span>
                {meta.description && (
                    <div className="relative group/info">
                        <span className="text-[10px] opacity-20 hover:opacity-100 transition-opacity cursor-help">INFO</span>
                        <div className="absolute right-0 bottom-full mb-2 w-48 p-2 bg-[var(--editor-side)] border border-[var(--editor-border)] rounded-lg shadow-xl text-[10px] opacity-0 invisible group-hover/info:opacity-100 group-hover/info:visible transition-all z-50">
                            {meta.description}
                        </div>
                    </div>
                )}
            </label>
            <div className="animate-in fade-in duration-300">
                {renderField()}
            </div>
        </div>
    );
};
