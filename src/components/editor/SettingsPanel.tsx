"use client";

import React, { useState } from "react";
import { useEditor, useNode, NodeTree, Node } from "@craftjs/core";
import { Trash2, X, ChevronDown, ChevronRight, Layers, Settings2, MousePointer2 } from "lucide-react";

interface ChildNodeItemProps {
    nodeId: string;
    depth?: number;
    onSelect?: () => void;
}

// Component to render a single child node item with expand/collapse
const ChildNodeItem: React.FC<ChildNodeItemProps> = ({ nodeId, depth = 0, onSelect }) => {
    const [isExpanded, setIsExpanded] = useState(false);
    const { actions } = useEditor();

    const { node, childNodes, isSelected } = useEditor((state) => {
        const nodeData = state.nodes[nodeId];
        const childNodeIds = nodeData?.data?.nodes || [];

        return {
            node: nodeData ? {
                id: nodeId,
                name: nodeData.data.displayName || nodeData.data.name || 'Component',
                hasChildren: childNodeIds.length > 0,
            } : null,
            childNodes: childNodeIds,
            isSelected: state.events.selected.has(nodeId),
        };
    });

    if (!node) return null;

    const handleSelect = () => {
        actions.selectNode(nodeId);
        onSelect?.();
    };

    return (
        <div className="border-l border-dashed border-zinc-600/30" style={{ marginLeft: depth > 0 ? 12 : 0 }}>
            <div
                className={`flex items-center gap-2 py-2 px-2 transition-colors hover:bg-white/5 ${isSelected ? 'bg-violet-500/10' : ''}`}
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
                <span className={`text-[11px] font-medium transition-colors ${isSelected ? 'text-violet-400' : 'text-zinc-400'}`}>{node.name}</span>
                <MousePointer2 size={10} className={`ml-auto transition-opacity ${isSelected ? 'opacity-100 text-violet-400' : 'opacity-20'}`} />
            </div>

            {/* Render children recursively */}
            {isExpanded && node.hasChildren && (
                <div className="pl-2">
                    {childNodes.map((childId: string) => (
                        <ChildNodeItem key={childId} nodeId={childId} depth={depth + 1} onSelect={onSelect} />
                    ))}
                </div>
            )}
        </div>
    );
};

// Component to show all children of the selected section
const ChildElementsTree: React.FC<{ nodeId: string; onSelect?: () => void }> = ({ nodeId, onSelect }) => {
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
        <div className="mt-4 border-t pt-4 border-[var(--editor-border)]">
            <button
                onClick={() => setIsExpanded(!isExpanded)}
                className="flex items-center gap-2 w-full text-left py-2 px-3 hover:bg-[var(--editor-hover)] transition-colors group"
            >
                <div className={`p-1 rounded transition-colors ${isExpanded ? 'bg-[var(--editor-accent-soft)] text-[var(--editor-accent)]' : 'bg-[var(--editor-input-bg)] opacity-60'}`}>
                    <Layers size={14} />
                </div>
                <span className="text-[10px] font-bold uppercase tracking-widest opacity-40">Elements in {nodeName}</span>
                <div className="ml-auto flex items-center gap-2">
                    <span className="text-[10px] px-1.5 py-0.5 bg-[var(--editor-input-bg)] border border-[var(--editor-border)] opacity-60 font-bold">
                        {childNodes.length}
                    </span>
                    {isExpanded ? <ChevronDown size={14} className="opacity-40" /> : <ChevronRight size={14} className="opacity-40" />}
                </div>
            </button>

            {isExpanded && (
                <div className="mt-2 space-y-1">
                    {childNodes.map((childId) => (
                        <ChildNodeItem key={childId} nodeId={childId} depth={0} onSelect={onSelect} />
                    ))}
                </div>
            )}
        </div>
    );
};

export const SettingsPanel = ({ onClose }: { onClose?: () => void }) => {
    const [activeTab, setActiveTab] = useState<"design" | "elements">("design");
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
        <div className="h-full flex flex-col overflow-hidden bg-[var(--editor-bg)] border-l border-[var(--editor-border)] text-[var(--editor-text)]">
            {/* Header */}
            <div className="p-4 border-b border-[var(--editor-border)] flex items-center justify-between">
                <div>
                    <h2 className="text-sm font-bold tracking-tight">Inspector</h2>
                    <p className="text-[10px] uppercase font-bold tracking-widest opacity-40">Properties</p>
                </div>
                {onClose && (
                    <button
                        onClick={onClose}
                        className="p-1.5 rounded-lg transition-colors hover:bg-[var(--editor-hover)] text-[var(--editor-text-muted)] hover:text-[var(--editor-text)]"
                        title="Close Settings"
                    >
                        <X size={16} />
                    </button>
                )}
            </div>

            {selected ? (
                <>
                    {/* Tabs */}
                    <div className="flex p-1 gap-1 mx-4 mt-4 bg-[var(--editor-input-bg)] border border-[var(--editor-border)]">
                        <button
                            onClick={() => setActiveTab("design")}
                            className={`flex-1 flex items-center justify-center gap-2 py-2 px-3 text-xs font-medium transition-all ${activeTab === "design"
                                ? "bg-[var(--editor-bg)] text-[var(--editor-accent)] shadow-sm border border-[var(--editor-border)]"
                                : "text-[var(--editor-text-muted)] hover:text-[var(--editor-text)]"
                                }`}
                        >
                            <Settings2 size={14} />
                            Design
                        </button>
                        <button
                            onClick={() => setActiveTab("elements")}
                            className={`flex-1 flex items-center justify-center gap-2 py-2 px-3 text-xs font-medium transition-all ${activeTab === "elements"
                                ? "bg-[var(--editor-bg)] text-[var(--editor-accent)] shadow-sm border border-[var(--editor-border)]"
                                : "text-[var(--editor-text-muted)] hover:text-[var(--editor-text)]"
                                }`}
                        >
                            <Layers size={14} />
                            Elements
                        </button>
                    </div>

                    <div className="flex-1 overflow-y-auto p-4 space-y-6">
                        {activeTab === "design" ? (
                            <div className="space-y-2 animate-in fade-in slide-in-from-right-2 duration-300">
                                {/* Component Badge */}
                                <div className="flex items-center gap-3 p-3 bg-[var(--editor-accent-soft)] border border-[var(--editor-border)]">
                                    <div>
                                        <p className="text-[10px] uppercase font-bold tracking-widest text-[var(--editor-accent)] opacity-60">Component</p>
                                        <h3 className="text-sm font-bold">{selected.name}</h3>
                                    </div>
                                </div>

                                {/* Settings Area */}
                                <div className="space-y-4">
                                    {selected.settings ? (
                                        React.createElement(selected.settings)
                                    ) : (
                                        <p className="text-xs text-center p-8 border border-dashed border-[var(--editor-border)] rounded-xl opacity-40">
                                            No settings available for this component
                                        </p>
                                    )}
                                </div>

                                {/* Actions Area */}
                                {selected.isDeletable && (
                                    <div className="pt-4 border-t border-[var(--editor-border)]">
                                        <button
                                            onClick={() => actions.delete(selected.id)}
                                            className="w-full flex items-center justify-center gap-2 py-2.5 px-4 bg-red-500/10 hover:bg-red-500/20 text-red-500 rounded-xl transition-colors font-medium text-xs border border-red-500/10"
                                        >
                                            <Trash2 size={14} />
                                            Remove Component
                                        </button>
                                    </div>
                                )}
                            </div>
                        ) : (
                            <div className="animate-in fade-in slide-in-from-right-2 duration-300">
                                {hasChildren ? (
                                    <ChildElementsTree nodeId={selected.id} onSelect={() => setActiveTab("design")} />
                                ) : (
                                    <div className="flex flex-col items-center justify-center py-12 text-center">
                                        <div className="w-12 h-12 bg-[var(--editor-input-bg)] flex items-center justify-center mb-3 opacity-40">
                                            <Layers size={20} />
                                        </div>
                                        <p className="text-xs font-medium opacity-60">No child elements</p>
                                        <p className="text-[10px] opacity-40 mt-1 uppercase tracking-widest font-bold">Flat Component</p>
                                    </div>
                                )}
                            </div>
                        )}
                    </div>
                </>
            ) : (
                <div className="flex-1 flex flex-col items-center justify-center p-8 text-center animate-in fade-in duration-500">
                    <div className="w-20 h-20 rounded-[2.5rem] bg-[var(--editor-input-bg)] flex items-center justify-center mb-6 relative group border border-[var(--editor-border)]">
                        <div className="absolute inset-0 rounded-[2.5rem] bg-[var(--editor-accent)] opacity-0 group-hover:opacity-5 transition-opacity duration-500" />
                        <MouseIcon className="w-10 h-10 text-[var(--editor-text-muted)] group-hover:text-[var(--editor-accent)] transition-colors duration-500" />
                    </div>
                    <div className="space-y-2">
                        <h3 className="text-sm font-bold tracking-tight">Nothing Selected</h3>
                        <p className="text-xs text-[var(--editor-text-muted)] max-w-[180px] leading-relaxed">
                            Click on any component on the canvas to edit its properties and layout.
                        </p>
                    </div>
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
