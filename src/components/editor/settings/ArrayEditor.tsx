"use client";

import React, { useState, useEffect } from "react";
import { PropMeta } from "./propTypes";
import { PropFieldRenderer } from "./PropFieldRenderer";
import { ChevronDown, ChevronUp, Plus, Trash2, GripVertical } from "lucide-react";

interface ArrayEditorProps {
    propKey: string;
    meta: PropMeta;
    value: Record<string, unknown>[];
    onChange: (value: Record<string, unknown>[]) => void;
    selectedItemIndex?: number; // Index of item to auto-expand (set when clicking on canvas)
}

export const ArrayEditor: React.FC<ArrayEditorProps> = ({
    propKey,
    meta,
    value = [],
    onChange,
    selectedItemIndex,
}) => {
    const [expandedItems, setExpandedItems] = useState<Set<number>>(new Set([0]));

    // Auto-expand the selected item when clicking on canvas
    useEffect(() => {
        if (selectedItemIndex !== undefined && selectedItemIndex >= 0) {
            setExpandedItems(new Set([selectedItemIndex]));
        }
    }, [selectedItemIndex]);

    const toggleItem = (index: number) => {
        const newExpanded = new Set(expandedItems);
        if (newExpanded.has(index)) {
            newExpanded.delete(index);
        } else {
            newExpanded.add(index);
        }
        setExpandedItems(newExpanded);
    };

    const addItem = () => {
        if (!meta.arrayItemSchema) return;

        // Create new item with default values from schema
        let newItem: Record<string, unknown> = {};
        Object.entries(meta.arrayItemSchema).forEach(([key, fieldMeta]) => {
            if (fieldMeta.type === 'hidden') return; // Skip hidden fields
            switch (fieldMeta.type) {
                case 'text':
                case 'textarea':
                    newItem[key] = '';
                    break;
                case 'number':
                case 'range':
                    newItem[key] = fieldMeta.min ?? 0;
                    break;
                case 'color':
                    newItem[key] = '#000000';
                    break;
                case 'toggle':
                    newItem[key] = false;
                    break;
                default:
                    newItem[key] = '';
            }
        });

        // Call onAddItem hook if provided (e.g., to generate unique ID)
        if (meta.onAddItem && typeof meta.onAddItem === 'function') {
            newItem = meta.onAddItem(newItem);
        }

        const newValue = [...value, newItem];
        onChange(newValue);
        setExpandedItems(new Set([...expandedItems, newValue.length - 1]));
    };

    const removeItem = (index: number) => {
        const newValue = value.filter((_, i) => i !== index);
        onChange(newValue);

        // Update expanded items indices
        const newExpanded = new Set<number>();
        expandedItems.forEach(i => {
            if (i < index) newExpanded.add(i);
            else if (i > index) newExpanded.add(i - 1);
        });
        setExpandedItems(newExpanded);
    };

    const updateItem = (index: number, field: string, fieldValue: unknown) => {
        const newValue = [...value];
        newValue[index] = { ...newValue[index], [field]: fieldValue };
        console.log('[ArrayEditor] updateItem called:', { index, field, fieldValue, newValue });
        onChange(newValue);
    };

    const moveItem = (fromIndex: number, toIndex: number) => {
        if (toIndex < 0 || toIndex >= value.length) return;
        const newValue = [...value];
        const [moved] = newValue.splice(fromIndex, 1);
        newValue.splice(toIndex, 0, moved);
        onChange(newValue);
    };

    if (!meta.arrayItemSchema) {
        return <div className="text-xs opacity-60 p-4 border border-dashed border-[var(--editor-border)] rounded-2xl text-center">No schema defined for items</div>;
    }

    return (
        <div className="space-y-3">
            <div className="flex items-center justify-between px-1">
                <label className="text-[10px] uppercase font-bold tracking-widest opacity-40">{meta.label}</label>
                <div className="px-1.5 py-0.5 rounded-full bg-[var(--editor-input-bg)] border border-[var(--editor-border)]">
                    <span className="text-[9px] font-bold opacity-60 tabular-nums">{value.length} Items</span>
                </div>
            </div>

            <div className="space-y-3">
                {value.map((item, index) => {
                    const isExpanded = expandedItems.has(index);
                    return (
                        <div
                            key={index}
                            className={`border transition-all duration-300 ${isExpanded
                                ? 'bg-[var(--editor-bg)]/30 border-zinc-600/60 shadow-sm'
                                : 'bg-[var(--editor-input-bg)] border-[var(--editor-border)]'
                                }`}
                        >
                            {/* Item Header */}
                            <div
                                className="flex items-center gap-3 p-3 cursor-pointer group"
                                onClick={() => toggleItem(index)}
                            >
                                <div className="p-1 rounded bg-[var(--editor-bg)] border border-[var(--editor-border)] opacity-40 group-hover:opacity-100 transition-opacity">
                                    <GripVertical size={12} />
                                </div>
                                <span className={`flex-1 text-xs font-bold truncate transition-colors ${isExpanded ? 'text-[var(--editor-accent)]' : 'opacity-60'}`}>
                                    {(() => {
                                        const firstTextKey = Object.keys(meta.arrayItemSchema!).find(
                                            k => meta.arrayItemSchema![k].type === 'text'
                                        );
                                        return firstTextKey && item[firstTextKey]
                                            ? String(item[firstTextKey])
                                            : `Item ${index + 1}`;
                                    })()}
                                </span>
                                <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <button
                                        onClick={(e) => { e.stopPropagation(); moveItem(index, index - 1); }}
                                        className="p-1.5 rounded bg-[var(--editor-bg)] border border-[var(--editor-border)] hover:text-[var(--editor-accent)] disabled:opacity-30"
                                        disabled={index === 0}
                                    >
                                        <ChevronUp size={12} />
                                    </button>
                                    <button
                                        onClick={(e) => { e.stopPropagation(); moveItem(index, index + 1); }}
                                        className="p-1.5 rounded bg-[var(--editor-bg)] border border-[var(--editor-border)] hover:text-[var(--editor-accent)] disabled:opacity-30"
                                        disabled={index === value.length - 1}
                                    >
                                        <ChevronDown size={12} />
                                    </button>
                                    <button
                                        onClick={(e) => { e.stopPropagation(); removeItem(index); }}
                                        className="p-1.5 rounded bg-red-500/10 border border-red-500/10 text-red-500 hover:bg-red-500/20"
                                    >
                                        <Trash2 size={12} />
                                    </button>
                                </div>
                                <div className={`transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`}>
                                    <ChevronDown size={14} className="opacity-30" />
                                </div>
                            </div>

                            {/* Item Content */}
                            {isExpanded && (
                                <div className="p-4 border-t border-[var(--editor-border)] space-y-5 animate-in fade-in slide-in-from-top-1 duration-200">
                                    {Object.entries(meta.arrayItemSchema!).map(([fieldKey, fieldMeta]) => (
                                        <PropFieldRenderer
                                            key={fieldKey}
                                            propKey={fieldKey}
                                            meta={fieldMeta}
                                            value={item[fieldKey]}
                                            onChange={(val) => updateItem(index, fieldKey, val)}
                                        />
                                    ))}
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>

            <button
                onClick={addItem}
                className="w-full flex items-center justify-center gap-2 py-3 px-4 border border-dashed border-[var(--editor-border)] bg-[var(--editor-input-bg)]/50 transition-all hover:bg-[var(--editor-accent-soft)] hover:border-[var(--editor-accent)] group"
            >
                <div className="p-1 rounded bg-[var(--editor-bg)] border border-[var(--editor-border)] group-hover:bg-[var(--editor-accent)] group-hover:text-white transition-colors">
                    <Plus size={12} />
                </div>
                <span className="text-xs font-bold uppercase tracking-wider opacity-60 group-hover:opacity-100 group-hover:text-[var(--editor-accent)] transition-all">Add New Item</span>
            </button>
        </div>
    );
};
