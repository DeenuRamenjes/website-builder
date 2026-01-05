"use client";

import React, { useState } from "react";
import { useNode } from "@craftjs/core";
import { PropMeta, PropMetaMap, PROP_GROUPS } from "./propTypes";
import { PropFieldRenderer } from "./PropFieldRenderer";
import { ArrayEditor } from "./ArrayEditor";
import { ChevronDown, ChevronRight } from "lucide-react";

// Type for craft config with propMeta
interface CraftConfig {
    props?: Record<string, unknown>;
    propMeta?: PropMetaMap;
    displayName?: string;
}

export const UniversalSectionSettings: React.FC = () => {
    const {
        actions: { setProp },
        props,
        propMeta,
    } = useNode((node) => ({
        props: node.data.props,
        propMeta: (node.data.custom?.propMeta ||
            (node.related?.type as unknown as { craft?: CraftConfig })?.craft?.propMeta ||
            {}) as PropMetaMap,
    }));

    const [collapsedGroups, setCollapsedGroups] = useState<Set<string>>(new Set());

    // If no propMeta defined, show a fallback message
    if (!propMeta || Object.keys(propMeta).length === 0) {
        return (
            <div className="text-sm opacity-60 text-center py-4">
                No editable properties defined for this component.
            </div>
        );
    }

    // Group props by their group field
    const groupedProps = Object.entries(propMeta).reduce<Record<string, Array<[string, PropMeta]>>>(
        (acc, [key, meta]) => {
            const group = meta.group || 'Other';
            if (!acc[group]) acc[group] = [];
            acc[group].push([key, meta]);
            return acc;
        },
        {}
    );

    // Sort groups in preferred order
    const groupOrder = Object.values(PROP_GROUPS);
    const sortedGroups = Object.keys(groupedProps).sort((a, b) => {
        const aIndex = groupOrder.indexOf(a as typeof groupOrder[number]);
        const bIndex = groupOrder.indexOf(b as typeof groupOrder[number]);
        if (aIndex === -1 && bIndex === -1) return a.localeCompare(b);
        if (aIndex === -1) return 1;
        if (bIndex === -1) return -1;
        return aIndex - bIndex;
    });

    const toggleGroup = (group: string) => {
        const newCollapsed = new Set(collapsedGroups);
        if (newCollapsed.has(group)) {
            newCollapsed.delete(group);
        } else {
            newCollapsed.add(group);
        }
        setCollapsedGroups(newCollapsed);
    };

    const handlePropChange = (propKey: string, value: unknown) => {
        setProp((props: Record<string, unknown>) => {
            props[propKey] = value;
        });
    };

    return (
        <div className="space-y-4">
            {sortedGroups.map((group) => {
                const groupProps = groupedProps[group];
                const isCollapsed = collapsedGroups.has(group);

                return (
                    <div
                        key={group}
                        className="rounded-lg overflow-hidden"
                        style={{ backgroundColor: 'var(--editor-input-bg)' }}
                    >
                        {/* Group Header */}
                        <button
                            onClick={() => toggleGroup(group)}
                            className="w-full flex items-center gap-2 p-3 hover:bg-white/5 transition-colors"
                        >
                            {isCollapsed ? (
                                <ChevronRight size={16} className="opacity-60" />
                            ) : (
                                <ChevronDown size={16} className="opacity-60" />
                            )}
                            <span className="text-sm font-semibold text-violet-400">{group}</span>
                            <span className="text-xs opacity-40 ml-auto">{groupProps.length}</span>
                        </button>

                        {/* Group Content */}
                        {!isCollapsed && (
                            <div className="px-3 pb-3 space-y-4">
                                {groupProps.map(([propKey, meta]) => {
                                    // Check conditional visibility
                                    if (meta.condition && !meta.condition(props as Record<string, unknown>)) {
                                        return null;
                                    }

                                    const currentValue = (props as Record<string, unknown>)?.[propKey];

                                    // Handle array type with ArrayEditor
                                    if (meta.type === 'array' && meta.arrayItemSchema) {
                                        return (
                                            <ArrayEditor
                                                key={propKey}
                                                propKey={propKey}
                                                meta={meta}
                                                value={(currentValue as Record<string, unknown>[]) || []}
                                                onChange={(val) => handlePropChange(propKey, val)}
                                            />
                                        );
                                    }

                                    // Handle other types with PropFieldRenderer
                                    return (
                                        <PropFieldRenderer
                                            key={propKey}
                                            propKey={propKey}
                                            meta={meta}
                                            value={currentValue}
                                            onChange={(val) => handlePropChange(propKey, val)}
                                        />
                                    );
                                })}
                            </div>
                        )}
                    </div>
                );
            })}
        </div>
    );
};

// Export a factory function for sections that need to pass propMeta at render time
export const createUniversalSettings = (propMeta: PropMetaMap): React.FC => {
    const SettingsComponent: React.FC = () => {
        const {
            actions: { setProp },
            props,
        } = useNode((node) => ({
            props: node.data.props,
        }));

        const [collapsedGroups, setCollapsedGroups] = useState<Set<string>>(new Set());

        // Group props by their group field
        const groupedProps = Object.entries(propMeta).reduce<Record<string, Array<[string, PropMeta]>>>(
            (acc, [key, meta]) => {
                const group = meta.group || 'Other';
                if (!acc[group]) acc[group] = [];
                acc[group].push([key, meta]);
                return acc;
            },
            {}
        );

        // Sort groups in preferred order
        const groupOrder = Object.values(PROP_GROUPS);
        const sortedGroups = Object.keys(groupedProps).sort((a, b) => {
            const aIndex = groupOrder.indexOf(a as typeof groupOrder[number]);
            const bIndex = groupOrder.indexOf(b as typeof groupOrder[number]);
            if (aIndex === -1 && bIndex === -1) return a.localeCompare(b);
            if (aIndex === -1) return 1;
            if (bIndex === -1) return -1;
            return aIndex - bIndex;
        });

        const toggleGroup = (group: string) => {
            const newCollapsed = new Set(collapsedGroups);
            if (newCollapsed.has(group)) {
                newCollapsed.delete(group);
            } else {
                newCollapsed.add(group);
            }
            setCollapsedGroups(newCollapsed);
        };

        const handlePropChange = (propKey: string, value: unknown) => {
            setProp((props: Record<string, unknown>) => {
                props[propKey] = value;
            });
        };

        return (
            <div className="space-y-4">
                {sortedGroups.map((group) => {
                    const groupProps = groupedProps[group];
                    const isCollapsed = collapsedGroups.has(group);

                    return (
                        <div
                            key={group}
                            className="rounded-lg overflow-hidden"
                            style={{ backgroundColor: 'var(--editor-input-bg)' }}
                        >
                            <button
                                onClick={() => toggleGroup(group)}
                                className="w-full flex items-center gap-2 p-3 hover:bg-white/5 transition-colors"
                            >
                                {isCollapsed ? (
                                    <ChevronRight size={16} className="opacity-60" />
                                ) : (
                                    <ChevronDown size={16} className="opacity-60" />
                                )}
                                <span className="text-sm font-semibold text-violet-400">{group}</span>
                                <span className="text-xs opacity-40 ml-auto">{groupProps.length}</span>
                            </button>

                            {!isCollapsed && (
                                <div className="px-3 pb-3 space-y-4">
                                    {groupProps.map(([propKey, meta]) => {
                                        if (meta.condition && !meta.condition(props as Record<string, unknown>)) {
                                            return null;
                                        }

                                        const currentValue = (props as Record<string, unknown>)?.[propKey];

                                        if (meta.type === 'array' && meta.arrayItemSchema) {
                                            return (
                                                <ArrayEditor
                                                    key={propKey}
                                                    propKey={propKey}
                                                    meta={meta}
                                                    value={(currentValue as Record<string, unknown>[]) || []}
                                                    onChange={(val) => handlePropChange(propKey, val)}
                                                />
                                            );
                                        }

                                        return (
                                            <PropFieldRenderer
                                                key={propKey}
                                                propKey={propKey}
                                                meta={meta}
                                                value={currentValue}
                                                onChange={(val) => handlePropChange(propKey, val)}
                                            />
                                        );
                                    })}
                                </div>
                            )}  
                        </div>
                    );
                })}
            </div>
        );
    };

    return SettingsComponent;
};
