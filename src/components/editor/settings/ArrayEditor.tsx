"use client";

import React, { useState } from "react";
import { PropMeta } from "./propTypes";
import { PropFieldRenderer } from "./PropFieldRenderer";
import { ChevronDown, ChevronUp, Plus, Trash2, GripVertical } from "lucide-react";

interface ArrayEditorProps {
    propKey: string;
    meta: PropMeta;
    value: Record<string, unknown>[];
    onChange: (value: Record<string, unknown>[]) => void;
}

export const ArrayEditor: React.FC<ArrayEditorProps> = ({
    propKey,
    meta,
    value = [],
    onChange,
}) => {
    const [expandedItems, setExpandedItems] = useState<Set<number>>(new Set([0]));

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
        const newItem: Record<string, unknown> = {};
        Object.entries(meta.arrayItemSchema).forEach(([key, fieldMeta]) => {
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
        return <div className="text-xs opacity-60">No schema defined for array items</div>;
    }

    return (
        <div className="space-y-2">
            <div className="flex items-center justify-between">
                <label className="settings-label">{meta.label}</label>
                <span className="text-xs opacity-40">{value.length} items</span>
            </div>

            <div className="space-y-2">
                {value.map((item, index) => (
                    <div
                        key={index}
                        className="rounded-lg border overflow-hidden"
                        style={{ borderColor: 'var(--editor-border)', backgroundColor: 'var(--editor-input-bg)' }}
                    >
                        {/* Item Header */}
                        <div
                            className="flex items-center gap-2 p-2 cursor-pointer hover:bg-white/5"
                            onClick={() => toggleItem(index)}
                        >
                            <GripVertical size={14} className="opacity-40 cursor-grab" />
                            <span className="flex-1 text-sm font-medium">
                                {/* Use first text field as preview or generic label */}
                                {(() => {
                                    const firstTextKey = Object.keys(meta.arrayItemSchema!).find(
                                        k => meta.arrayItemSchema![k].type === 'text'
                                    );
                                    return firstTextKey && item[firstTextKey]
                                        ? String(item[firstTextKey]).slice(0, 30)
                                        : `Item ${index + 1}`;
                                })()}
                            </span>
                            <div className="flex items-center gap-1">
                                <button
                                    onClick={(e) => { e.stopPropagation(); moveItem(index, index - 1); }}
                                    className="p-1 rounded hover:bg-white/10 disabled:opacity-30"
                                    disabled={index === 0}
                                >
                                    <ChevronUp size={14} />
                                </button>
                                <button
                                    onClick={(e) => { e.stopPropagation(); moveItem(index, index + 1); }}
                                    className="p-1 rounded hover:bg-white/10 disabled:opacity-30"
                                    disabled={index === value.length - 1}
                                >
                                    <ChevronDown size={14} />
                                </button>
                                <button
                                    onClick={(e) => { e.stopPropagation(); removeItem(index); }}
                                    className="p-1 rounded hover:bg-red-500/20 text-red-400"
                                >
                                    <Trash2 size={14} />
                                </button>
                            </div>
                        </div>

                        {/* Item Content */}
                        {expandedItems.has(index) && (
                            <div className="p-3 border-t space-y-3" style={{ borderColor: 'var(--editor-border)' }}>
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
                ))}
            </div>

            <button
                onClick={addItem}
                className="w-full flex items-center justify-center gap-2 py-2 px-4 rounded-lg border border-dashed transition-colors hover:bg-violet-500/10 hover:border-violet-500/50"
                style={{ borderColor: 'var(--editor-border)' }}
            >
                <Plus size={16} />
                <span className="text-sm">Add Item</span>
            </button>
        </div>
    );
};
