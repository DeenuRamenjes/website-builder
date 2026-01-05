"use client";

import React, { useState } from "react";
import { useEditor, useNode, NodeTree, Node } from "@craftjs/core";
import { Trash2, X, ChevronDown, ChevronRight, Layers, Settings2, MousePointer2 } from "lucide-react";

interface ChildNodeItemProps {
    nodeId: string;
    depth?: number;
}

// Component to render a single child node item with expand/collapse
const ChildNodeItem: React.FC<ChildNodeItemProps> = ({ nodeId, depth = 0 }) => {
    const [isExpanded, setIsExpanded] = useState(false);
    const [isEditing, setIsEditing] = useState(false);

    const { actions } = useEditor(); // Get actions directly

    const { node, childNodes } = useEditor((state) => {
        const nodeData = state.nodes[nodeId];
        const childNodeIds = nodeData?.data?.nodes || [];

        return {
            node: nodeData ? {
                id: nodeId,
                name: nodeData.data.displayName || nodeData.data.name || 'Component',
                settings: nodeData.related?.settings,
                hasChildren: childNodeIds.length > 0,
            } : null,
            childNodes: childNodeIds,
        };
    });

    if (!node) return null;

    const handleSelect = () => {
        actions.selectNode(nodeId);
        setIsEditing(true);
    };

    return (
        <div className="border-l border-dashed border-zinc-600/30" style={{ marginLeft: depth > 0 ? 12 : 0 }}>
            <div
                className={`flex items-center gap-2 py-2 px-2 rounded-lg cursor-pointer transition-colors hover:bg-white/5 ${isEditing ? 'bg-violet-500/10' : ''}`}
                onClick={handleSelect}
            >
                {node.hasChildren ? (
                    <button
                        onClick={(e) => { e.stopPropagation(); setIsExpanded(!isExpanded); }}
                        className="p-0.5 hover:bg-white/10 rounded"
                    >
                        {isExpanded ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                    </button>
                ) : (
                    <span className="w-4"></span>
                )}
                <span className="text-xs text-zinc-400">{node.name}</span>
                <MousePointer2 size={12} className="ml-auto opacity-40" />
            </div>

            {/* Show inline settings when editing */}
            {isEditing && node.settings && (
                <div className="ml-6 mt-2 mb-3 p-3 rounded-lg border" style={{ backgroundColor: 'var(--editor-input-bg)', borderColor: 'var(--editor-border)' }}>
                    <div className="flex items-center justify-between mb-3">
                        <span className="text-xs font-medium text-violet-400">{node.name} Settings</span>
                        <button
                            onClick={() => setIsEditing(false)}
                            className="p-1 rounded hover:bg-white/10"
                        >
                            <X size={12} />
                        </button>
                    </div>
                    {React.createElement(node.settings)}
                </div>
            )}

            {/* Render children recursively */}
            {isExpanded && node.hasChildren && (
                <div className="pl-2">
                    {childNodes.map((childId: string) => (
                        <ChildNodeItem key={childId} nodeId={childId} depth={depth + 1} />
                    ))}
                </div>
            )}
        </div>
    );
};

// Component to show all children of the selected section
const ChildElementsTree: React.FC<{ nodeId: string }> = ({ nodeId }) => {
    const [isExpanded, setIsExpanded] = useState(true);

    const { childNodes, nodeName } = useEditor((state) => {
        const node = state.nodes[nodeId];
        const childNodes = node?.data?.nodes || [];

        // Get linked nodes (Element canvas containers)
        const linkedNodes = node?.data?.linkedNodes || {};
        const allChildIds = [...childNodes, ...Object.values(linkedNodes)];

        return {
            childNodes: allChildIds as string[],
            nodeName: node?.data?.displayName || node?.data?.name || 'Section',
        };
    });

    if (childNodes.length === 0) return null;

    return (
        <div className="mt-4 border-t pt-4" style={{ borderColor: 'var(--editor-border)' }}>
            <button
                onClick={() => setIsExpanded(!isExpanded)}
                className="flex items-center gap-2 w-full text-left py-2 px-3 rounded-lg hover:bg-white/5 transition-colors"
            >
                {isExpanded ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
                <Layers size={16} className="text-violet-400" />
                <span className="text-sm font-medium">Elements in {nodeName}</span>
                <span className="text-xs ml-auto px-2 py-0.5 rounded-full bg-violet-500/20 text-violet-400">
                    {childNodes.length}
                </span>
            </button>

            {isExpanded && (
                <div className="mt-2 pl-2">
                    {childNodes.map((childId) => (
                        <ChildNodeItem key={childId} nodeId={childId} depth={0} />
                    ))}
                </div>
            )}
        </div>
    );
};

export const SettingsPanel = ({ onClose }: { onClose?: () => void }) => {
    const { selected, actions, hasChildren } = useEditor((state, query) => {
        const [currentNodeId] = state.events.selected;
        let selected;
        let hasChildren = false;

        if (currentNodeId) {
            const node = state.nodes[currentNodeId];
            const childNodes = node?.data?.nodes || [];
            const linkedNodes = node?.data?.linkedNodes || {};
            hasChildren = childNodes.length > 0 || Object.keys(linkedNodes).length > 0;

            selected = {
                id: currentNodeId,
                name: node.data.displayName || node.data.name,
                settings: node.related && node.related.settings,
                isDeletable: query.node(currentNodeId).isDeletable(),
            };
        }

        return { selected, hasChildren };
    });

    return (
        <div className="h-full backdrop-blur-xl border-l p-4 overflow-y-auto" style={{ backgroundColor: 'var(--editor-bg)', borderColor: 'var(--editor-border)', color: 'var(--editor-text)' }}>
            <div className="flex items-start justify-between mb-6">
                <div>
                    <h2 className="text-lg font-semibold mb-1">Settings</h2>
                    <p className="text-xs opacity-60">Edit component properties</p>
                </div>
                {onClose && (
                    <button
                        onClick={onClose}
                        className="p-1.5 rounded-lg transition-colors hover:bg-black/10 text-zinc-400 hover:text-zinc-600 dark:hover:bg-white/10 dark:text-zinc-500 dark:hover:text-zinc-300"
                        title="Close Settings"
                    >
                        <X size={18} />
                    </button>
                )}
            </div>

            {selected ? (
                <div className="space-y-4">
                    {/* Current Component Header */}
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <div className="w-2 h-2 rounded-full bg-violet-500 animate-pulse" />
                            <span className="text-sm font-medium">{selected.name}</span>
                        </div>
                        <span className="text-xs px-2 py-1 bg-violet-500/20 text-violet-500 rounded-full">
                            Selected
                        </span>
                    </div>

                    {/* Section/Component Settings */}
                    <div className="border-t pt-4" style={{ borderColor: 'var(--editor-border)' }}>
                        <div className="flex items-center gap-2 mb-3">
                            <Settings2 size={14} className="text-violet-400" />
                            <span className="text-xs font-medium uppercase tracking-wider opacity-60">
                                {selected.name} Settings
                            </span>
                        </div>
                        {selected.settings && React.createElement(selected.settings)}
                    </div>

                    {/* Child Elements Tree (only for sections/containers with children) */}
                    {hasChildren && <ChildElementsTree nodeId={selected.id} />}

                    {/* Delete Button */}
                    {selected.isDeletable && (
                        <div className="border-t pt-4" style={{ borderColor: 'var(--editor-border)' }}>
                            <button
                                onClick={() => actions.delete(selected.id)}
                                className="w-full flex items-center justify-center gap-2 py-2.5 px-4 bg-red-500/10 hover:bg-red-500/20 text-red-500 rounded-lg transition-colors font-medium text-sm"
                            >
                                <Trash2 size={16} />
                                Delete Component
                            </button>
                        </div>
                    )}
                </div>
            ) : (
                <div className="flex flex-col items-center justify-center h-64 text-center">
                    <div className="w-16 h-16 rounded-full flex items-center justify-center mb-4" style={{ backgroundColor: 'var(--editor-input-bg)' }}>
                        <MouseIcon className="w-8 h-8 opacity-40" />
                    </div>
                    <p className="text-sm opacity-60">Click on a component</p>
                    <p className="text-xs mt-1 opacity-40">to edit its properties</p>
                </div>
            )}
        </div>
    );
};

const MouseIcon = ({ className }: { className?: string }) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
    >
        <rect x="5" y="2" width="14" height="20" rx="7" />
        <path d="M12 6v4" />
    </svg>
);
