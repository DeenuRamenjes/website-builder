"use client";

import React, { useState, useRef } from "react";
import { useEditor, Editor, Frame } from "@craftjs/core";
import {
    Briefcase, Rocket, Building2, Palette, ShoppingBag, BookOpen, UtensilsCrossed, Calendar,
    Check, X
} from "lucide-react";
import { useTheme } from "../ThemeProvider";
import {
    Text, Button, Container, Image, Heading, Card, CardTop, CardBottom,
    Divider, Spacer, Video, Badge, Input, List, Icon, Avatar, Stat, Emoji, Link as UserLink,
    DynamicItemsGrid, DynamicCard,
    HeroSection, FeaturesSection, CTASection, GallerySection, FooterSection,
    PricingSection, TestimonialsSection, TeamSection, ContactSection, FAQSection,
    PortfolioSection, SkillsSection, TimelineSection,
    StatsSection, ServicesSection, AboutSection, ClientsSection,
    NewsletterSection, BlogSection,
    ProductShowcaseSection,
    MenuSection, ReservationSection,
    ScheduleSection, SpeakersSection, VenueSection, TicketsSection,
    // Themed Heroes
    PortfolioHero, StartupHero, BusinessHero, AgencyHero,
    EcommerceHero, BlogHero, RestaurantHero, EventHero,
    // Themed Headers
    PortfolioHeader, StartupHeader, BusinessHeader, AgencyHeader,
    EcommerceHeader, BlogHeader, RestaurantHeader, EventHeader,
    PortfolioFooter, StartupFooter, BusinessFooter, AgencyFooter,
    EcommerceFooter, BlogFooter, RestaurantFooter, EventFooter,
    PricingCardItem, ServiceCardItem, TicketCardItem, TeamCardItem, ClientCardItem, FeatureCardItem
} from "../user";

// Resolver for the preview Editor context
const previewResolver = {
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
    PortfolioHero, StartupHero, BusinessHero, AgencyHero,
    EcommerceHero, BlogHero, RestaurantHero, EventHero,
    PortfolioHeader, StartupHeader, BusinessHeader, AgencyHeader,
    EcommerceHeader, BlogHeader, RestaurantHeader, EventHeader,
    PortfolioFooter, StartupFooter, BusinessFooter, AgencyFooter,
    EcommerceFooter, BlogFooter, RestaurantFooter, EventFooter,
    PricingCardItem, ServiceCardItem, TicketCardItem, TeamCardItem, ClientCardItem, FeatureCardItem,
    DynamicItemsGrid, DynamicCard
};

interface PresetTemplate {
    id: string;
    name: string;
    description: string;
    icon: React.ReactNode;
    color: string;
    sections: React.ReactElement[];
}

const presetTemplates: PresetTemplate[] = [
    {
        id: "portfolio",
        name: "Portfolio",
        description: "Personal / Freelancer",
        icon: <Briefcase size={20} />,
        color: "#f59e0b",
        sections: [
            <PortfolioHeader key="header" />,
            <PortfolioHero key="hero" />,
            <PortfolioSection key="portfolio" />,
            <SkillsSection key="skills" />,
            <TimelineSection key="timeline" />,
            <ContactSection key="contact" />,
            <PortfolioFooter key="footer" />,
        ],
    },
    {
        id: "startup",
        name: "Startup / SaaS",
        description: "App landing page",
        icon: <Rocket size={20} />,
        color: "#3b82f6",
        sections: [
            <StartupHeader key="header" />,
            <StartupHero key="hero" />,
            <FeaturesSection key="features" />,
            <PricingSection key="pricing" />,
            <TestimonialsSection key="testimonials" />,
            <FAQSection key="faq" />,
            <CTASection key="cta" />,
            <StartupFooter key="footer" />,
        ],
    },
    {
        id: "business",
        name: "Business",
        description: "Small business website",
        icon: <Building2 size={20} />,
        color: "#10b981",
        sections: [
            <BusinessHeader key="header" />,
            <BusinessHero key="hero" />,
            <AboutSection key="about" />,
            <ServicesSection key="services" />,
            <TeamSection key="team" />,
            <StatsSection key="stats" />,
            <ClientsSection key="clients" />,
            <ContactSection key="contact" />,
            <BusinessFooter key="footer" />,
        ],
    },
    {
        id: "agency",
        name: "Agency",
        description: "Creative agency",
        icon: <Palette size={20} />,
        color: "#ec4899",
        sections: [
            <AgencyHeader key="header" />,
            <AgencyHero key="hero" />,
            <ServicesSection key="services" />,
            <PortfolioSection key="portfolio" />,
            <TeamSection key="team" />,
            <TestimonialsSection key="testimonials" />,
            <ClientsSection key="clients" />,
            <CTASection key="cta" />,
            <AgencyFooter key="footer" />,
        ],
    },
    {
        id: "ecommerce",
        name: "E-commerce",
        description: "Product landing",
        icon: <ShoppingBag size={20} />,
        color: "#8b5cf6",
        sections: [
            <EcommerceHeader key="header" />,
            <EcommerceHero key="hero" />,
            <ProductShowcaseSection key="products" />,
            <FeaturesSection key="features" />,
            <GallerySection key="gallery" />,
            <TestimonialsSection key="testimonials" />,
            <NewsletterSection key="newsletter" />,
            <EcommerceFooter key="footer" />,
        ],
    },
    {
        id: "blog",
        name: "Blog",
        description: "Content creator",
        icon: <BookOpen size={20} />,
        color: "#06b6d4",
        sections: [
            <BlogHeader key="header" />,
            <BlogHero key="hero" />,
            <BlogSection key="blog" />,
            <NewsletterSection key="newsletter" />,
            <AboutSection key="about" />,
            <ContactSection key="contact" />,
            <BlogFooter key="footer" />,
        ],
    },
    {
        id: "restaurant",
        name: "Restaurant",
        description: "Hospitality",
        icon: <UtensilsCrossed size={20} />,
        color: "#f97316",
        sections: [
            <RestaurantHeader key="header" />,
            <RestaurantHero key="hero" />,
            <MenuSection key="menu" />,
            <ReservationSection key="reservation" />,
            <GallerySection key="gallery" />,
            <TestimonialsSection key="testimonials" />,
            <ContactSection key="contact" />,
            <RestaurantFooter key="footer" />,
        ],
    },
    {
        id: "event",
        name: "Event",
        description: "Conference / Meetup",
        icon: <Calendar size={20} />,
        color: "#ef4444",
        sections: [
            <EventHeader key="header" />,
            <EventHero key="hero" />,
            <ScheduleSection key="schedule" />,
            <SpeakersSection key="speakers" />,
            <TicketsSection key="tickets" />,
            <VenueSection key="venue" />,
            <FAQSection key="faq" />,
            <ContactSection key="contact" />,
            <EventFooter key="footer" />,
        ],
    },
];

// Preview component that shows multiple sections stacked in isolated Editor context with dynamic height
const PresetPreviewRenderer = ({ sections, isDark }: { sections: React.ReactElement[]; isDark: boolean }) => {
    const contentRef = React.useRef<HTMLDivElement>(null);
    const [measuredHeight, setMeasuredHeight] = React.useState(350);
    const scale = 0.18;

    React.useEffect(() => {
        if (contentRef.current) {
            const actualHeight = contentRef.current.scrollHeight;
            const scaledHeight = Math.min(actualHeight * scale, 450); // Cap at 450px
            setMeasuredHeight(Math.max(scaledHeight, 150)); // Minimum 150px
        }
    }, [sections]);

    return (
        <div
            className={`w-[320px] rounded-lg overflow-hidden border ${isDark ? "border-zinc-700 bg-zinc-950" : "border-zinc-300 bg-white"}`}
            style={{ height: measuredHeight }}
        >
            <div
                ref={contentRef}
                className="origin-top-left"
                style={{
                    transform: `scale(${scale})`,
                    width: '1778px',
                    transformOrigin: 'top left',
                    pointerEvents: 'none'
                }}
            >
                <Editor resolver={previewResolver} enabled={false}>
                    <Frame>
                        <Container backgroundColor="var(--section-bg)" padding={0} minHeight={0}>
                            {sections.map((section, i) => (
                                <div key={i}>{section}</div>
                            ))}
                        </Container>
                    </Frame>
                </Editor>
            </div>
        </div>
    );
};


interface PresetCardProps {
    template: PresetTemplate;
    isDark: boolean;
    loadingPreset: string | null;
    appliedPreset: string | null;
    onApply: (template: PresetTemplate) => void;
}

const PresetCard = ({ template, isDark, loadingPreset, appliedPreset, onApply }: PresetCardProps) => {
    const [showPreview, setShowPreview] = useState(false);
    const [position, setPosition] = useState({ top: 0, left: 0 });
    const cardRef = useRef<HTMLButtonElement>(null);

    const handleMouseEnter = () => {
        if (cardRef.current) {
            const rect = cardRef.current.getBoundingClientRect();
            const previewWidth = 350;
            const previewHeight = 500;

            let left = rect.right + 12;
            let top = rect.top - 50;

            // Keep in viewport
            if (left + previewWidth > window.innerWidth) {
                left = rect.left - previewWidth - 12;
            }
            if (top + previewHeight > window.innerHeight) {
                top = window.innerHeight - previewHeight - 20;
            }
            if (top < 10) top = 10;

            setPosition({ top, left });
        }
        setShowPreview(true);
    };

    return (
        <>
            <button
                ref={cardRef}
                onClick={() => onApply(template)}
                onMouseEnter={handleMouseEnter}
                onMouseLeave={() => setShowPreview(false)}
                disabled={loadingPreset !== null}
                className={`w-full p-4 rounded-xl text-left transition-all duration-200 group border ${appliedPreset === template.id
                    ? "border-green-500 bg-green-500/10"
                    : isDark
                        ? "border-zinc-800 hover:border-violet-500/50 hover:bg-zinc-800/50"
                        : "border-zinc-200 hover:border-violet-500/50 hover:bg-zinc-50"
                    } ${loadingPreset === template.id ? "opacity-70" : ""}`}
            >
                <div className="flex items-start gap-3">
                    <div
                        className={`p-2.5 rounded-lg transition-colors ${appliedPreset === template.id ? "bg-green-500/20" : isDark ? "bg-zinc-800" : "bg-zinc-100"
                            } group-hover:bg-opacity-80`}
                        style={{ color: appliedPreset === template.id ? "#22c55e" : template.color }}
                    >
                        {appliedPreset === template.id ? <Check size={20} /> : template.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                        <h3 className={`font-semibold text-sm ${isDark ? "text-white" : "text-zinc-900"}`}>
                            {template.name}
                        </h3>
                        <p className={`text-xs mt-0.5 ${isDark ? "text-zinc-500" : "text-zinc-400"}`}>
                            {template.description}
                        </p>
                        <p className="text-[10px] text-violet-500 mt-1.5">
                            {template.sections.length} sections
                        </p>
                    </div>
                    {loadingPreset === template.id && (
                        <div className="animate-spin w-4 h-4 border-2 border-violet-500 border-t-transparent rounded-full" />
                    )}
                </div>
            </button>

            {/* Live Preview Popup */}
            {showPreview && (
                <div
                    className={`fixed z-[9999] p-3 rounded-xl shadow-2xl border ${isDark ? "bg-zinc-900 border-zinc-700" : "bg-white border-zinc-200"}`}
                    style={{
                        top: position.top,
                        left: position.left,
                        pointerEvents: 'none'
                    }}
                >
                    <PresetPreviewRenderer sections={template.sections} isDark={isDark} />
                    <div className="mt-2">
                        <h4 className={`font-bold text-sm ${isDark ? "text-white" : "text-zinc-900"}`}>{template.name} Template</h4>
                        <p className={`text-xs mt-0.5 ${isDark ? "text-zinc-400" : "text-zinc-500"}`}>
                            {template.sections.length} sections • Click to apply
                        </p>
                    </div>
                </div>
            )}
        </>
    );
};

export const PresetsSidebar = ({ onClose }: { onClose?: () => void }) => {
    const { theme } = useTheme();
    const { actions, query } = useEditor();
    const isDark = theme === "dark";
    const [loadingPreset, setLoadingPreset] = useState<string | null>(null);
    const [appliedPreset, setAppliedPreset] = useState<string | null>(null);

    const handleApplyPreset = async (template: PresetTemplate) => {
        setLoadingPreset(template.id);

        try {
            const rootNodeId = "ROOT";

            // Clear existing content first
            const rootNode = query.node(rootNodeId).get();
            if (rootNode && rootNode.data.nodes) {
                for (const childId of [...rootNode.data.nodes]) {
                    actions.delete(childId);
                }
            }

            // Add each section to the canvas
            for (const section of template.sections) {
                const freshTree = query.parseReactElement(section).toNodeTree();
                actions.addNodeTree(freshTree, rootNodeId);
            }

            setAppliedPreset(template.id);
            setTimeout(() => setAppliedPreset(null), 2000);
        } catch (error) {
            console.error("Failed to apply preset:", error);
        } finally {
            setLoadingPreset(null);
        }
    };

    return (
        <div className={`h-full flex flex-col border-r ${isDark ? "bg-zinc-900 border-zinc-800" : "bg-white border-zinc-200"}`}>
            <div className={`p-4 border-b ${isDark ? "border-zinc-800/50" : "border-zinc-200"} flex items-center justify-between`}>
                <div>
                    <div className="flex items-center gap-2 mb-1">
                        <Rocket size={18} className="text-violet-500" />
                        <h2 className={`font-bold text-sm ${isDark ? "text-white" : "text-zinc-900"}`}>Presets</h2>
                    </div>
                    <p className={`text-xs ${isDark ? "text-zinc-500" : "text-zinc-400"}`}>
                        Hover for preview, click to apply
                    </p>
                </div>
                {onClose && (
                    <button
                        onClick={onClose}
                        className={`p-1.5 rounded-lg transition-colors ${isDark ? "hover:bg-zinc-800 text-zinc-500 hover:text-zinc-300" : "hover:bg-zinc-100 text-zinc-400 hover:text-zinc-600"}`}
                        title="Close Sidebar"
                    >
                        <X size={18} />
                    </button>
                )}
            </div>

            <div className="flex-1 overflow-y-auto p-3 space-y-2">
                {presetTemplates.map((template) => (
                    <PresetCard
                        key={template.id}
                        template={template}
                        isDark={isDark}
                        loadingPreset={loadingPreset}
                        appliedPreset={appliedPreset}
                        onApply={handleApplyPreset}
                    />
                ))}
            </div>

            <div className={`p-3 border-t text-center ${isDark ? "border-zinc-800/50" : "border-zinc-200"}`}>
                <p className={`text-[10px] ${isDark ? "text-zinc-600" : "text-zinc-400"}`}>
                    ⚠️ Applying a preset replaces current content
                </p>
            </div>
        </div>
    );
};
