"use client";

import React, { useState, useEffect, useRef } from "react";
import { Editor, Frame, Element, useEditor } from "@craftjs/core";
import { Topbar } from "./Topbar";
import { Toolbox } from "./Toolbox";
import { SettingsPanel } from "./SettingsPanel";
import { ThemeProvider, useTheme } from "../ThemeProvider";
import { Monitor, Tablet, Smartphone, X, Trash2, GripVertical, PanelsTopLeft, Pencil, Layers, Rocket, Paintbrush, Copy } from "lucide-react";
import { PagesSidebar, Page } from "./PagesSidebar";
import { SectionsSidebar } from "./SectionsSidebar";
import { PresetsSidebar } from "./PresetsSidebar";
import { DesignSidebar, DesignSettings, defaultDesignSettings } from "./DesignSidebar";
import { api } from "@/lib/api";

import {
    Text,
    Button,
    Container,
    Image,
    Heading,
    Card,
    CardTop,
    CardBottom,
    Divider,
    Spacer,
    Video,
    Badge,
    Input,
    List,
    Icon,
    Avatar,
    Stat,
    Emoji,
    Link as UserLink,
    DynamicItemsGrid,
    DynamicCard,
    HeroSection, FeaturesSection, CTASection, GallerySection, FooterSection,
    PricingSection, TestimonialsSection, TeamSection, ContactSection, FAQSection,
    PortfolioSection, SkillsSection, TimelineSection,
    StatsSection, ServicesSection, AboutSection, ClientsSection,
    NewsletterSection, BlogSection,
    ProductShowcaseSection, MenuSection, ReservationSection,
    ScheduleSection, SpeakersSection, VenueSection, TicketsSection,
    PortfolioHero, StartupHero, BusinessHero, AgencyHero,
    EcommerceHero, BlogHero, RestaurantHero, EventHero,
    PortfolioHeader, StartupHeader, BusinessHeader, AgencyHeader,
    EcommerceHeader, BlogHeader, RestaurantHeader, EventHeader,
    PortfolioFooter, StartupFooter, BusinessFooter, AgencyFooter,
    EcommerceFooter, BlogFooter, RestaurantFooter, EventFooter,
} from "../user";
import { PricingCardItem } from "../user/sections/allsections/PricingSection";
import { ServiceCardItem } from "../user/sections/allsections/ServicesSection";
import { TicketCardItem } from "../user/sections/allsections/TicketsSection";
import { TeamCardItem } from "../user/sections/allsections/TeamSection";
import { ClientCardItem } from "../user/sections/allsections/ClientsSection";
import { FeatureCardItem } from "../user/sections/allsections/FeaturesSection";

const resolverComponents = {
    Text, Button, Container, Image, Heading, Card, CardTop, CardBottom,
    Divider, Spacer, Video, Link: UserLink, Badge, Input, List, Icon, Avatar, Stat, Emoji,
    HeroSection, FeaturesSection, CTASection, GallerySection, FooterSection,
    PricingSection, TestimonialsSection, TeamSection, ContactSection, FAQSection,
    PortfolioSection, SkillsSection, TimelineSection,
    StatsSection, ServicesSection, AboutSection, ClientsSection,
    NewsletterSection, BlogSection,
    ProductShowcaseSection,
    MenuSection, ReservationSection,
    ScheduleSection, SpeakersSection, VenueSection, TicketsSection,
    PricingCardItem, ServiceCardItem, TicketCardItem, TeamCardItem, ClientCardItem, FeatureCardItem,
    PortfolioHero, StartupHero, BusinessHero, AgencyHero,
    EcommerceHero, BlogHero, RestaurantHero, EventHero,
    PortfolioHeader, StartupHeader, BusinessHeader, AgencyHeader,
    EcommerceHeader, BlogHeader, RestaurantHeader, EventHeader,
    PortfolioFooter, StartupFooter, BusinessFooter, AgencyFooter,
    EcommerceFooter, BlogFooter, RestaurantFooter, EventFooter,
    DynamicItemsGrid, DynamicCard
};


const DEFAULT_PAGE_DATA = '{"ROOT":{"type":{"resolvedName":"Container"},"isCanvas":true,"props":{"backgroundColor":"var(--section-bg)","padding":40,"minHeight":600},"displayName":"Container","custom":{},"hidden":false,"nodes":["welcome-heading","welcome-spacer-1","welcome-text","welcome-spacer-2","welcome-buttons"],"linkedNodes":{}},"welcome-heading":{"type":{"resolvedName":"Heading"},"isCanvas":false,"props":{"text":"Welcome to PageCraft","level":1,"textAlign":"center","color":"var(--section-text)"},"displayName":"Heading","parent":"ROOT","custom":{},"hidden":false,"nodes":[],"linkedNodes":{}},"welcome-spacer-1":{"type":{"resolvedName":"Spacer"},"isCanvas":false,"props":{"height":20},"displayName":"Spacer","parent":"ROOT","custom":{},"hidden":false,"nodes":[],"linkedNodes":{}},"welcome-text":{"type":{"resolvedName":"Text"},"isCanvas":false,"props":{"text":"Start building your website by dragging components from the left sidebar. Click on any component to edit its properties in the right panel.","fontSize":16,"textAlign":"center","color":"var(--section-text-muted)"},"displayName":"Text","parent":"ROOT","custom":{},"hidden":false,"nodes":[],"linkedNodes":{}},"welcome-spacer-2":{"type":{"resolvedName":"Spacer"},"isCanvas":false,"props":{"height":40},"displayName":"Spacer","parent":"ROOT","custom":{},"hidden":false,"nodes":[],"linkedNodes":{}},"welcome-buttons":{"type":{"resolvedName":"Container"},"isCanvas":true,"props":{"flexDirection":"row","justifyContent":"center","gap":20,"backgroundColor":"transparent","padding":0},"displayName":"Container","parent":"ROOT","custom":{},"hidden":false,"nodes":["btn-get-started","btn-learn-more"],"linkedNodes":{}},"btn-get-started":{"type":{"resolvedName":"Button"},"isCanvas":false,"props":{"text":"Get Started","size":"lg","variant":"solid"},"displayName":"Button","parent":"welcome-buttons","custom":{},"hidden":false,"nodes":[],"linkedNodes":{}},"btn-learn-more":{"type":{"resolvedName":"Button"},"is Canvas":false,"props":{"text":"Learn More","size":"lg","variant":"outline"},"displayName":"Button","parent":"welcome-buttons","custom":{},"hidden":false,"nodes":[],"linkedNodes":{}}}';

// Custom render component for hover effects
const RenderNode = ({ render }: { render: React.ReactNode }) => {
    return <>{render}</>;
};

const HoverIndicator = ({ isPreview, containerRef }: { isPreview: boolean; containerRef: React.RefObject<HTMLDivElement | null> }) => {
    const { actions, connectors, hoveredNodeId, query, enabled } = useEditor((state) => ({
        hoveredNodeId: state.events.hovered,
        enabled: state.options.enabled,
    }));

    const [style, setStyle] = useState<React.CSSProperties>({ opacity: 0, visibility: 'hidden', transform: 'translate3d(0,0,0)' });
    const [name, setName] = useState<string>('');
    const [nodeId, setNodeId] = useState<string | null>(null);
    const timeoutRef = useRef<number | null>(null);

    useEffect(() => {
        // Clear any pending update
        if (timeoutRef.current) {
            cancelAnimationFrame(timeoutRef.current);
        }

        // Extract actual ID from hoveredNodeId (can be string or Set)
        let id: string | null = null;
        if (hoveredNodeId) {
            if (typeof hoveredNodeId === 'string') {
                id = hoveredNodeId;
            } else if (hoveredNodeId instanceof Set && hoveredNodeId.size > 0) {
                id = Array.from(hoveredNodeId)[0];
            }
        }

        // Debounce the update to filter out rapid parent-sibling bubbling
        timeoutRef.current = requestAnimationFrame(() => {
            if (isPreview || !enabled || !id || id === 'ROOT' || id === 'root') {
                setStyle((prev) => ({ ...prev, opacity: 0, visibility: 'hidden' }));
                setNodeId(null);
                return;
            }

            try {
                const node = query.node(id).get();
                if (!node || !node.dom || !containerRef.current) {
                    setStyle((prev) => ({ ...prev, opacity: 0, visibility: 'hidden' }));
                    setNodeId(null);
                    return;
                }

                const containerRect = containerRef.current.getBoundingClientRect();
                const domRect = node.dom.getBoundingClientRect();

                const top = domRect.top - containerRect.top + containerRef.current.scrollTop;
                const left = domRect.left - containerRect.left + containerRef.current.scrollLeft;

                setName(node.data.displayName || node.data.name);
                setNodeId(id);

                setStyle({
                    opacity: 1,
                    visibility: 'visible',
                    transform: `translate3d(${left}px, ${top}px, 0)`,
                    width: domRect.width,
                    height: domRect.height,
                });
            } catch (e) {
                setStyle((prev) => ({ ...prev, opacity: 0, visibility: 'hidden' }));
                setNodeId(null);
            }
        });

        return () => {
            if (timeoutRef.current) {
                cancelAnimationFrame(timeoutRef.current);
            }
        };
    }, [hoveredNodeId, isPreview, enabled, query, containerRef]);

    return (
        <div className="hover-indicator" style={style}>
            <div className="hover-label-container">
                <div className="hover-label">
                    <span className="hover-name">{name}</span>
                    {nodeId && (
                        <button
                            onClick={(e) => {
                                e.stopPropagation();
                                actions.selectNode(nodeId);
                            }}
                            className="hover-edit-button"
                            title="Edit"
                        >
                            <Pencil size={12} />
                        </button>
                    )}
                    {nodeId && (
                        <button
                            onClick={(e) => {
                                e.stopPropagation();
                                try {
                                    // Get the parent and position
                                    const currentNode = query.node(nodeId).get();
                                    const parentId = currentNode.data.parent;
                                    if (parentId) {
                                        // Get the serialized node tree
                                        const nodeTree = query.node(nodeId).toNodeTree();
                                        const parentNode = query.node(parentId).get();
                                        const currentIndex = parentNode.data.nodes?.indexOf(nodeId) ?? -1;

                                        // Generate new IDs for all nodes in the tree
                                        const generateId = () => Math.random().toString(36).substring(2, 12);
                                        const oldToNewId: Record<string, string> = {};

                                        // Create fresh node tree with new IDs (deep clone)
                                        // eslint-disable-next-line @typescript-eslint/no-explicit-any
                                        const freshNodes: Record<string, any> = {};
                                        Object.entries(nodeTree.nodes).forEach(([oldId, node]) => {
                                            const newId = generateId();
                                            oldToNewId[oldId] = newId;
                                            // Deep clone the node
                                            freshNodes[newId] = JSON.parse(JSON.stringify(node));
                                        });

                                        // Update parent references and child node arrays
                                        Object.keys(freshNodes).forEach((newId) => {
                                            const node = freshNodes[newId];
                                            if (node.data.parent && oldToNewId[node.data.parent]) {
                                                node.data.parent = oldToNewId[node.data.parent];
                                            }
                                            if (node.data.nodes) {
                                                node.data.nodes = node.data.nodes.map((childId: string) => oldToNewId[childId] || childId);
                                            }
                                            if (node.data.linkedNodes) {
                                                const newLinkedNodes: Record<string, string> = {};
                                                Object.entries(node.data.linkedNodes).forEach(([key, linkedId]) => {
                                                    newLinkedNodes[key] = oldToNewId[linkedId as string] || linkedId as string;
                                                });
                                                node.data.linkedNodes = newLinkedNodes;
                                            }
                                        });

                                        const freshTree = {
                                            rootNodeId: oldToNewId[nodeTree.rootNodeId],
                                            nodes: freshNodes
                                        };

                                        // Add the cloned tree after current node
                                        actions.addNodeTree(freshTree, parentId, currentIndex + 1);
                                    }
                                } catch (err) {
                                    console.error('Failed to duplicate node:', err);
                                }
                            }}
                            className="hover-copy-button"
                            title="Duplicate"
                        >
                            <Copy size={12} />
                        </button>
                    )}
                    {nodeId && (
                        <button
                            onClick={(e) => {
                                e.stopPropagation();
                                actions.delete(nodeId);
                            }}
                            className="hover-delete-button"
                            title="Delete"
                        >
                            <Trash2 size={12} />
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
};

const EditorUI = ({ siteId }: { siteId: string }) => {
    const { actions, enabled, query } = useEditor((state) => ({
        enabled: state.options.enabled,
    }));
    const { theme } = useTheme();
    const isDark = theme === "dark";

    const [viewport, setViewport] = useState("100%");
    const [isPreviewMode, setIsPreviewMode] = useState(false);
    const [previewViewport, setPreviewViewport] = useState("100%");
    const [activeSidebar, setActiveSidebar] = useState<"pages" | "sections" | "presets" | "components" | "design">("pages");
    const [isLeftSidebarOpen, setIsLeftSidebarOpen] = useState(true);
    const [isRightSidebarOpen, setIsRightSidebarOpen] = useState(false);
    const canvasContainerRef = useRef<HTMLDivElement>(null);

    const [pages, setPages] = useState<Page[]>([]);
    const [activePageId, setActivePageId] = useState<string>("");
    const [isLoading, setIsLoading] = useState(true);
    const [isPageLoading, setIsPageLoading] = useState(false);
    const [designSettings, setDesignSettings] = useState<DesignSettings>(defaultDesignSettings);

    const { selectedNodeId } = useEditor((state) => {
        const [currentNodeId] = state.events.selected;
        return { selectedNodeId: currentNodeId };
    });

    // Auto-open/close right sidebar based on selection
    useEffect(() => {
        if (selectedNodeId) {
            setIsRightSidebarOpen(true);
        } else {
            setIsRightSidebarOpen(false);
        }
    }, [selectedNodeId]);

    useEffect(() => {
        fetchPages();
    }, [siteId]);

    const fetchPages = async () => {
        console.log('fetchPages called for siteId:', siteId);
        setIsLoading(true);
        try {
            let data = await api.getPages(siteId);
            console.log('Fetched pages:', data.length);

            // If no pages exist, create a default Home page
            if (data.length === 0) {
                console.log('No pages found, creating default Home page...');
                const newPage = await api.createPage(siteId, "Home", "index");
                data = [newPage];
                console.log('Default Home page created:', newPage._id);
            }

            setPages(data);

            if (data.length > 0) {
                const initialPage = data[0];
                console.log('Setting activePageId to:', initialPage._id);
                setActivePageId(initialPage._id);
                setIsPageLoading(true);

                // Check if page has saved data from backend
                if (initialPage.data && initialPage.data.trim() !== '') {
                    console.log('Loading saved page data from backend');
                    try {
                        actions.deserialize(initialPage.data);
                    } catch (e) {
                        console.error("Failed to deserialize page data", e);
                    }
                } else {
                    console.log('No saved data found, showing welcome template');
                    actions.deserialize(DEFAULT_PAGE_DATA);
                }

                setIsPageLoading(false);

                // Load design settings if available
                if (initialPage.designSettings) {
                    setDesignSettings(initialPage.designSettings);
                }
            }
        } catch (error) {
            console.error("Failed to fetch pages", error);
        } finally {
            setIsLoading(false);
        }
    };

    const savePageData = async () => {
        if (!activePageId || isPageLoading || isLoading) {
            console.log('Skipping save: still loading');
            return;
        }
        const currentData = query.serialize();
        try {
            await api.updatePage(activePageId, { data: currentData, designSettings });
        } catch (error) {
            console.error("Auto-save failed", error);
        }
    };

    // Auto-save every 30 seconds
    useEffect(() => {
        if (!activePageId || isPreviewMode) return;

        const interval = setInterval(() => {
            savePageData();
        }, 30000);

        return () => clearInterval(interval);
    }, [activePageId, isPreviewMode, query]);

    const handlePageSelect = async (id: string) => {
        // Save current page data before switching
        await savePageData();

        setActivePageId(id);
        setIsPageLoading(true);
        const targetPage = pages.find(p => p._id === id);

        try {
            if (targetPage && targetPage.data && targetPage.data.trim() !== '') {
                actions.deserialize(targetPage.data);
            } else {
                actions.deserialize(DEFAULT_PAGE_DATA);
            }
        } catch (e) {
            console.error("Failed to deserialize page data on switch", e);
        } finally {
            setIsPageLoading(false);
        }

        // Load design settings for the new page
        if (targetPage?.designSettings) {
            setDesignSettings(targetPage.designSettings);
        } else {
            setDesignSettings(defaultDesignSettings);
        }
    };

    const handlePageAdd = async (name: string, slug: string) => {
        try {
            const newPage = await api.createPage(siteId, name, slug);
            setPages([...pages, newPage]);
            handlePageSelect(newPage._id);
        } catch (error) {
            console.error("Failed to add page", error);
        }
    };

    const handlePageDelete = async (id: string) => {
        if (pages.length <= 1) return;
        try {
            await api.deletePage(id);
            const updatedPages = pages.filter(p => p._id !== id);
            setPages(updatedPages);
            if (activePageId === id) {
                handlePageSelect(updatedPages[0]._id);
            }
        } catch (error) {
            console.error("Failed to delete page", error);
        }
    };

    const handlePageUpdate = async (id: string, updates: Partial<Page>) => {
        try {
            const updatedPage = await api.updatePage(id, updates);
            setPages(pages.map(p => p._id === id ? updatedPage : p));
        } catch (error) {
            console.error("Failed to update page", error);
        }
    };

    const viewports = [
        { id: "100%", icon: Monitor, label: "Desktop" },
        { id: "768px", icon: Tablet, label: "Tablet" },
        { id: "375px", icon: Smartphone, label: "Mobile" },
    ];

    const handlePreview = () => {
        setPreviewViewport(viewport);
        actions.setOptions((options) => (options.enabled = false));
        setIsPreviewMode(true);
    };

    const exitPreview = () => {
        actions.setOptions((options) => (options.enabled = true));
        setIsPreviewMode(false);
    };

    const handleSidebarTabClick = (tab: "pages" | "sections" | "presets" | "components" | "design") => {
        if (isLeftSidebarOpen && activeSidebar === tab) {
            setIsLeftSidebarOpen(false);
        } else {
            setActiveSidebar(tab);
            setIsLeftSidebarOpen(true);
        }
    };

    if (isLoading) {
        return (
            <div className="h-screen w-screen flex items-center justify-center bg-zinc-950">
                <div className="animate-pulse text-violet-500 font-bold">Loading Editor...</div>
            </div>
        );
    }

    return (
        <div className={`h-screen flex flex-col overflow-hidden ${isDark ? "bg-zinc-950" : "bg-zinc-100"}`}>
            {/* Topbar logic */}
            {!isPreviewMode ? (
                <Topbar
                    siteId={siteId}
                    activePageId={activePageId}
                    onViewportChange={setViewport}
                    currentViewport={viewport}
                    onPreview={handlePreview}
                    isPageLoading={isPageLoading}
                />
            ) : (
                <div className={`h-14 px-4 flex items-center justify-between border-b ${isDark ? "bg-zinc-900 border-zinc-800" : "bg-white border-zinc-200"
                    }`}>
                    <span className={`font-medium ${isDark ? "text-white" : "text-zinc-900"}`}>
                        Preview Mode
                    </span>

                    <div className={`flex items-center gap-1 rounded-xl p-1 ${isDark ? "bg-zinc-800" : "bg-zinc-100"}`}>
                        {viewports.map(({ id, icon: ViewportIcon, label }) => (
                            <button
                                key={id}
                                onClick={() => setPreviewViewport(id)}
                                className={`p-2 rounded-lg transition-all duration-200 ${previewViewport === id
                                    ? "bg-violet-600 text-white shadow-lg shadow-violet-500/25"
                                    : isDark
                                        ? "text-zinc-400 hover:text-white hover:bg-zinc-700"
                                        : "text-zinc-600 hover:text-zinc-900 hover:bg-zinc-200"
                                    }`}
                                title={label}
                            >
                                <ViewportIcon size={18} />
                            </button>
                        ))}
                    </div>

                    <button
                        onClick={exitPreview}
                        className="flex items-center gap-2 px-4 py-2 bg-violet-600 text-white rounded-lg font-medium text-sm hover:bg-violet-500 transition-colors"
                    >
                        <X size={16} />
                        Exit Preview
                    </button>
                </div>
            )}

            <div className="flex-1 flex overflow-hidden relative">
                {/* Left Sidebar - Icon bar (always visible, not overlay) */}
                {!isPreviewMode && (
                    <div className="w-16 flex flex-col items-center py-4 gap-4 bg-zinc-900 border-r border-zinc-800 z-20">
                        <button
                            onClick={() => handleSidebarTabClick("sections")}
                            className={`p-3 rounded-xl transition-all ${isLeftSidebarOpen && activeSidebar === "sections" ? "bg-violet-600 text-white shadow-lg shadow-violet-600/20" : "text-zinc-500 hover:text-white"}`}
                            title="Sections"
                        >
                            <Layers size={20} />
                        </button>
                        <button
                            onClick={() => handleSidebarTabClick("components")}
                            className={`p-3 rounded-xl transition-all ${isLeftSidebarOpen && activeSidebar === "components" ? "bg-violet-600 text-white shadow-lg shadow-violet-600/20" : "text-zinc-500 hover:text-white"}`}
                            title="Components"
                        >
                            <GripVertical size={20} />
                        </button>
                        <button
                            onClick={() => handleSidebarTabClick("presets")}
                            className={`p-3 rounded-xl transition-all ${isLeftSidebarOpen && activeSidebar === "presets" ? "bg-violet-600 text-white shadow-lg shadow-violet-600/20" : "text-zinc-500 hover:text-white"}`}
                            title="Presets"
                        >
                            <Rocket size={20} />
                        </button>
                        <button
                            onClick={() => handleSidebarTabClick("design")}
                            className={`p-3 rounded-xl transition-all ${isLeftSidebarOpen && activeSidebar === "design" ? "bg-violet-600 text-white shadow-lg shadow-violet-600/20" : "text-zinc-500 hover:text-white"}`}
                            title="Design System"
                        >
                            <Paintbrush size={20} />
                        </button>
                        <button
                            onClick={() => handleSidebarTabClick("pages")}
                            className={`p-3 rounded-xl transition-all ${isLeftSidebarOpen && activeSidebar === "pages" ? "bg-violet-600 text-white shadow-lg shadow-violet-600/20" : "text-zinc-500 hover:text-white"}`}
                            title="Pages"
                        >
                            <PanelsTopLeft size={20} />
                        </button>
                    </div>
                )}

                {/* Left Sidebar Panel - Overlay */}
                {!isPreviewMode && isLeftSidebarOpen && (
                    <div className="absolute left-16 top-0 bottom-0 w-60 bg-zinc-900 z-30">
                        {activeSidebar === "pages" && (
                            <PagesSidebar
                                pages={pages}
                                activePageId={activePageId}
                                onPageSelect={handlePageSelect}
                                onPageAdd={handlePageAdd}
                                onPageDelete={handlePageDelete}
                                onPageUpdate={handlePageUpdate}
                                onClose={() => setIsLeftSidebarOpen(false)}
                            />
                        )}
                        {activeSidebar === "sections" && (
                            <SectionsSidebar onClose={() => setIsLeftSidebarOpen(false)} />
                        )}
                        {activeSidebar === "presets" && (
                            <PresetsSidebar onClose={() => setIsLeftSidebarOpen(false)} />
                        )}
                        {activeSidebar === "components" && (
                            <Toolbox onClose={() => setIsLeftSidebarOpen(false)} />
                        )}
                        {activeSidebar === "design" && (
                            <DesignSidebar
                                onClose={() => setIsLeftSidebarOpen(false)}
                                designSettings={designSettings}
                                onDesignChange={setDesignSettings}
                            />
                        )}
                    </div>
                )}

                {/* Canvas Area - Always persistent */}
                <div className={`flex-1 p-4 overflow-auto canvas-area ${isDark ? "bg-zinc-900/50" : "bg-zinc-200/50"
                    }`}>
                    <div
                        ref={canvasContainerRef}
                        className={`relative mx-auto min-h-full transition-all duration-300 ${isDark ? "bg-zinc-950" : "bg-white"
                            }`}
                        style={{
                            width: isPreviewMode ? previewViewport : viewport,
                            maxWidth: "100%",
                        }}
                    >
                        <HoverIndicator isPreview={isPreviewMode} containerRef={canvasContainerRef} />
                        <Frame>
                            <Element
                                is={Container}
                                id="ROOT"
                                backgroundColor="var(--section-bg)"
                                padding={40}
                                minHeight={600}
                                canvas
                            />
                        </Frame>
                    </div>
                </div>

                {/* Settings Panel - Overlay from right */}
                {!isPreviewMode && isRightSidebarOpen && (
                    <div className="absolute right-0 top-0 bottom-0 w-80 bg-zinc-900 z-30">
                        <SettingsPanel onClose={() => setIsRightSidebarOpen(false)} />
                    </div>
                )}
            </div>
        </div>
    );
};

export const WebsiteEditor = ({ siteId }: { siteId: string }) => {
    return (
        <ThemeProvider>
            <Editor
                resolver={resolverComponents}
                enabled={true}
                onRender={RenderNode}
            >
                <EditorUI siteId={siteId} />
            </Editor>
        </ThemeProvider>
    );
};
