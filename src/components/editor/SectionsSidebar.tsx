"use client";

import React, { useState, useRef } from "react";
import { useEditor, Editor, Frame } from "@craftjs/core";
import {
    ChevronDown, Layers, Zap, MousePointer2, Images,
    CreditCard, MessageSquare, Users, PhoneCall, HelpCircle, PanelBottom,
    Newspaper, Mail, BarChart3, Briefcase, Clock,
    UtensilsCrossed, Calendar, Star, Building2, Menu, X
} from "lucide-react";

import { useTheme } from "../ThemeProvider";
import {
    Text, Button, Container, Image, Heading, Card, CardTop, CardBottom,
    Divider, Spacer, Video, Badge, Input, List, Icon, Avatar, Stat, Emoji, Link as UserLink,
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
    EcommerceFooter, BlogFooter, RestaurantFooter, EventFooter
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
    EcommerceFooter, BlogFooter, RestaurantFooter, EventFooter
};

// Preview wrapper component that renders section in isolated Editor context with dynamic height
const PreviewRenderer = ({ children, isDark }: { children: React.ReactNode; isDark: boolean }) => {
    const contentRef = React.useRef<HTMLDivElement>(null);
    const [measuredHeight, setMeasuredHeight] = React.useState(200);
    const scale = 0.2;

    React.useEffect(() => {
        if (contentRef.current) {
            // Measure the actual content height and scale it
            const actualHeight = contentRef.current.scrollHeight;
            const scaledHeight = Math.min(actualHeight * scale, 300); // Cap at 300px
            setMeasuredHeight(Math.max(scaledHeight, 60)); // Minimum 60px
        }
    }, [children]);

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
                    width: '1600px',
                    transformOrigin: 'top left',
                    pointerEvents: 'none'
                }}
            >
                <Editor resolver={previewResolver} enabled={false}>
                    <Frame>
                        {children}
                    </Frame>
                </Editor>
            </div>
        </div>
    );
};


interface SectionItemProps {
    icon: React.ReactNode;
    label: string;
    description: string;
    component: React.ReactElement;
    onDragStart: (ref: HTMLDivElement | null) => void;
    isDark: boolean;
}

const SectionItem = ({ icon, label, description, component, onDragStart, isDark }: SectionItemProps) => {
    const [showPreview, setShowPreview] = useState(false);
    const [position, setPosition] = useState({ top: 0, left: 0 });
    const itemRef = useRef<HTMLDivElement>(null);

    const handleMouseEnter = () => {
        if (itemRef.current) {
            const rect = itemRef.current.getBoundingClientRect();
            const previewWidth = 350;
            const viewportWidth = window.innerWidth;
            const left = rect.right + 12;

            const previewHeight = 280;
            let top = rect.top - 20;
            if (top + previewHeight > window.innerHeight) {
                top = window.innerHeight - previewHeight - 20;
            }
            if (top < 10) top = 10;

            setPosition({ top, left: Math.min(left, viewportWidth - previewWidth - 20) });
        }
        setShowPreview(true);
    };

    return (
        <>
            <div
                ref={(ref) => {
                    if (ref) {
                        itemRef.current = ref;
                        onDragStart(ref);
                    }
                }}
                onMouseEnter={handleMouseEnter}
                onMouseLeave={() => setShowPreview(false)}
                className={`flex items-center gap-3 p-2.5 rounded-lg cursor-grab active:cursor-grabbing transition-all duration-200 hover:scale-[1.02] group ${isDark
                    ? "hover:bg-zinc-800/50 border border-transparent hover:border-violet-500/30"
                    : "hover:bg-zinc-100 border border-transparent hover:border-violet-500/30"
                    }`}
            >
                <div className={`p-2 rounded-lg ${isDark ? "bg-zinc-800" : "bg-zinc-100"} group-hover:bg-violet-600/20 transition-colors`}>
                    <div className="text-violet-500 opacity-80 group-hover:opacity-100 transition-opacity">
                        {icon}
                    </div>
                </div>
                <div className="flex-1 min-w-0">
                    <span className={`text-xs font-medium ${isDark ? "text-zinc-400" : "text-zinc-600"} group-hover:text-violet-500 transition-colors`}>
                        {label}
                    </span>
                </div>
            </div>

            {/* Live Component Preview */}
            {showPreview && (
                <div
                    className={`fixed z-[9999] p-3 rounded-xl shadow-2xl border ${isDark ? "bg-zinc-900 border-zinc-700" : "bg-white border-zinc-200"}`}
                    style={{
                        top: position.top,
                        left: position.left,
                        pointerEvents: 'none'
                    }}
                >
                    <PreviewRenderer isDark={isDark}>
                        {component}
                    </PreviewRenderer>
                    <div className="mt-2">
                        <h4 className={`font-bold text-sm ${isDark ? "text-white" : "text-zinc-900"}`}>{label}</h4>
                        <p className={`text-xs mt-0.5 ${isDark ? "text-zinc-400" : "text-zinc-500"}`}>{description}</p>
                    </div>
                </div>
            )}
        </>
    );
};

interface CollapsibleSectionProps {
    title: string;
    icon: React.ReactNode;
    children: React.ReactNode;
    defaultOpen?: boolean;
    isDark: boolean;
}

const CollapsibleSection = ({ title, icon, children, defaultOpen = false, isDark }: CollapsibleSectionProps) => {
    const [isOpen, setIsOpen] = useState(defaultOpen);

    return (
        <div className={`border-b ${isDark ? "border-zinc-800/50" : "border-zinc-200"}`}>
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-full flex items-center justify-between py-3 px-1 hover:opacity-80 transition-opacity group"
            >
                <div className="flex items-center gap-2">
                    <span className="text-violet-500">{icon}</span>
                    <h4 className={`text-xs font-bold uppercase tracking-wider ${isDark ? "text-zinc-400" : "text-zinc-500"} group-hover:text-violet-500 transition-colors`}>
                        {title}
                    </h4>
                </div>
                <ChevronDown
                    size={12}
                    className={`${isDark ? "text-zinc-500" : "text-zinc-400"} transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
                />
            </button>
            <div
                className={`overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-[2000px] opacity-100 pb-3' : 'max-h-0 opacity-0'
                    }`}
            >
                <div className="space-y-1">
                    {children}
                </div>
            </div>
        </div>
    );
};

export const SectionsSidebar = ({ onClose }: { onClose?: () => void }) => {
    const { theme } = useTheme();
    const { connectors } = useEditor();
    const isDark = theme === "dark";

    return (
        <div className={`h-full flex flex-col border-r ${isDark ? "bg-zinc-900 border-zinc-800" : "bg-white border-zinc-200"}`}>
            <div className={`p-4 border-b ${isDark ? "border-zinc-800/50" : "border-zinc-200"} flex items-center justify-between`}>
                <div>
                    <div className="flex items-center gap-2 mb-1">
                        <Layers size={18} className="text-violet-500" />
                        <h2 className={`font-bold text-sm ${isDark ? "text-white" : "text-zinc-900"}`}>Sections</h2>
                    </div>
                    <p className={`text-xs ${isDark ? "text-zinc-500" : "text-zinc-400"}`}>
                        Hover for preview, drag to canvas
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

            <div className="flex-1 overflow-y-auto p-3">
                {/* Headers / Navigation */}
                <CollapsibleSection title="Headers" icon={<Menu size={14} />} defaultOpen={true} isDark={isDark}>
                    <SectionItem icon={<Briefcase size={16} />} label="Portfolio Header" description="Personal branding nav" component={<PortfolioHeader />} onDragStart={(ref) => ref && connectors.create(ref, <PortfolioHeader />)} isDark={isDark} />
                    <SectionItem icon={<Zap size={16} />} label="Startup Header" description="SaaS/App header" component={<StartupHeader />} onDragStart={(ref) => ref && connectors.create(ref, <StartupHeader />)} isDark={isDark} />
                    <SectionItem icon={<Building2 size={16} />} label="Business Header" description="Professional with topbar" component={<BusinessHeader />} onDragStart={(ref) => ref && connectors.create(ref, <BusinessHeader />)} isDark={isDark} />
                    <SectionItem icon={<Star size={16} />} label="Agency Header" description="Creative minimal nav" component={<AgencyHeader />} onDragStart={(ref) => ref && connectors.create(ref, <AgencyHeader />)} isDark={isDark} />
                    <SectionItem icon={<CreditCard size={16} />} label="E-commerce Header" description="Shop nav with cart" component={<EcommerceHeader />} onDragStart={(ref) => ref && connectors.create(ref, <EcommerceHeader />)} isDark={isDark} />
                    <SectionItem icon={<Newspaper size={16} />} label="Blog Header" description="Content site nav" component={<BlogHeader />} onDragStart={(ref) => ref && connectors.create(ref, <BlogHeader />)} isDark={isDark} />
                    <SectionItem icon={<UtensilsCrossed size={16} />} label="Restaurant Header" description="Elegant dining nav" component={<RestaurantHeader />} onDragStart={(ref) => ref && connectors.create(ref, <RestaurantHeader />)} isDark={isDark} />
                    <SectionItem icon={<Calendar size={16} />} label="Event Header" description="Conference nav" component={<EventHeader />} onDragStart={(ref) => ref && connectors.create(ref, <EventHeader />)} isDark={isDark} />
                </CollapsibleSection>

                {/* Footers */}
                <CollapsibleSection title="Footers" icon={<PanelBottom size={14} />} defaultOpen={false} isDark={isDark}>
                    <SectionItem icon={<Briefcase size={16} />} label="Portfolio Footer" description="Personal site footer" component={<PortfolioFooter />} onDragStart={(ref) => ref && connectors.create(ref, <PortfolioFooter />)} isDark={isDark} />
                    <SectionItem icon={<Zap size={16} />} label="Startup Footer" description="SaaS/App footer" component={<StartupFooter />} onDragStart={(ref) => ref && connectors.create(ref, <StartupFooter />)} isDark={isDark} />
                    <SectionItem icon={<Building2 size={16} />} label="Business Footer" description="Corporate info footer" component={<BusinessFooter />} onDragStart={(ref) => ref && connectors.create(ref, <BusinessFooter />)} isDark={isDark} />
                    <SectionItem icon={<Star size={16} />} label="Agency Footer" description="Creative agency footer" component={<AgencyFooter />} onDragStart={(ref) => ref && connectors.create(ref, <AgencyFooter />)} isDark={isDark} />
                    <SectionItem icon={<CreditCard size={16} />} label="E-commerce Footer" description="Shop info & links" component={<EcommerceFooter />} onDragStart={(ref) => ref && connectors.create(ref, <EcommerceFooter />)} isDark={isDark} />
                    <SectionItem icon={<Newspaper size={16} />} label="Blog Footer" description="Content site footer" component={<BlogFooter />} onDragStart={(ref) => ref && connectors.create(ref, <BlogFooter />)} isDark={isDark} />
                    <SectionItem icon={<UtensilsCrossed size={16} />} label="Restaurant Footer" description="Dining hours & info" component={<RestaurantFooter />} onDragStart={(ref) => ref && connectors.create(ref, <RestaurantFooter />)} isDark={isDark} />
                    <SectionItem icon={<Calendar size={16} />} label="Event Footer" description="Conference info footer" component={<EventFooter />} onDragStart={(ref) => ref && connectors.create(ref, <EventFooter />)} isDark={isDark} />
                </CollapsibleSection>

                {/* Hero Sections */}
                <CollapsibleSection title="Heroes" icon={<Star size={14} />} defaultOpen={false} isDark={isDark}>
                    <SectionItem icon={<Layers size={16} />} label="Default Hero" description="Simple landing page hero" component={<HeroSection />} onDragStart={(ref) => ref && connectors.create(ref, <HeroSection />)} isDark={isDark} />
                    <SectionItem icon={<Briefcase size={16} />} label="Portfolio Hero" description="Personal branding hero" component={<PortfolioHero />} onDragStart={(ref) => ref && connectors.create(ref, <PortfolioHero />)} isDark={isDark} />
                    <SectionItem icon={<Zap size={16} />} label="Startup Hero" description="SaaS/App landing hero" component={<StartupHero />} onDragStart={(ref) => ref && connectors.create(ref, <StartupHero />)} isDark={isDark} />
                    <SectionItem icon={<Building2 size={16} />} label="Business Hero" description="Corporate hero with stats" component={<BusinessHero />} onDragStart={(ref) => ref && connectors.create(ref, <BusinessHero />)} isDark={isDark} />
                    <SectionItem icon={<Star size={16} />} label="Agency Hero" description="Creative agency hero" component={<AgencyHero />} onDragStart={(ref) => ref && connectors.create(ref, <AgencyHero />)} isDark={isDark} />
                    <SectionItem icon={<CreditCard size={16} />} label="E-commerce Hero" description="Product landing hero" component={<EcommerceHero />} onDragStart={(ref) => ref && connectors.create(ref, <EcommerceHero />)} isDark={isDark} />
                    <SectionItem icon={<Newspaper size={16} />} label="Blog Hero" description="Content creator hero" component={<BlogHero />} onDragStart={(ref) => ref && connectors.create(ref, <BlogHero />)} isDark={isDark} />
                    <SectionItem icon={<UtensilsCrossed size={16} />} label="Restaurant Hero" description="Fine dining hero" component={<RestaurantHero />} onDragStart={(ref) => ref && connectors.create(ref, <RestaurantHero />)} isDark={isDark} />
                    <SectionItem icon={<Calendar size={16} />} label="Event Hero" description="Conference/event hero" component={<EventHero />} onDragStart={(ref) => ref && connectors.create(ref, <EventHero />)} isDark={isDark} />
                </CollapsibleSection>

                {/* Features & Content */}
                <CollapsibleSection title="Features & Content" icon={<Zap size={14} />} defaultOpen={false} isDark={isDark}>
                    <SectionItem icon={<Zap size={16} />} label="Features" description="Showcase key features with icons" component={<FeaturesSection />} onDragStart={(ref) => ref && connectors.create(ref, <FeaturesSection />)} isDark={isDark} />
                    <SectionItem icon={<Briefcase size={16} />} label="Services" description="Display your services in a grid" component={<ServicesSection />} onDragStart={(ref) => ref && connectors.create(ref, <ServicesSection />)} isDark={isDark} />
                    <SectionItem icon={<Layers size={16} />} label="About" description="Two-column about section" component={<AboutSection />} onDragStart={(ref) => ref && connectors.create(ref, <AboutSection />)} isDark={isDark} />
                    <SectionItem icon={<BarChart3 size={16} />} label="Stats" description="Display impressive statistics" component={<StatsSection />} onDragStart={(ref) => ref && connectors.create(ref, <StatsSection />)} isDark={isDark} />
                    <SectionItem icon={<HelpCircle size={16} />} label="FAQ" description="Frequently asked questions" component={<FAQSection />} onDragStart={(ref) => ref && connectors.create(ref, <FAQSection />)} isDark={isDark} />
                </CollapsibleSection>

                {/* Portfolio & Gallery */}
                <CollapsibleSection title="Portfolio & Gallery" icon={<Images size={14} />} isDark={isDark}>
                    <SectionItem icon={<Images size={16} />} label="Portfolio Grid" description="Showcase projects in a grid" component={<PortfolioSection />} onDragStart={(ref) => ref && connectors.create(ref, <PortfolioSection />)} isDark={isDark} />
                    <SectionItem icon={<Images size={16} />} label="Gallery" description="Image gallery with grid layout" component={<GallerySection />} onDragStart={(ref) => ref && connectors.create(ref, <GallerySection />)} isDark={isDark} />
                    <SectionItem icon={<Zap size={16} />} label="Skills" description="Skills with progress bars" component={<SkillsSection />} onDragStart={(ref) => ref && connectors.create(ref, <SkillsSection />)} isDark={isDark} />
                    <SectionItem icon={<Clock size={16} />} label="Timeline" description="Experience timeline with dates" component={<TimelineSection />} onDragStart={(ref) => ref && connectors.create(ref, <TimelineSection />)} isDark={isDark} />
                </CollapsibleSection>

                {/* Social Proof */}
                <CollapsibleSection title="Social Proof" icon={<MessageSquare size={14} />} isDark={isDark}>
                    <SectionItem icon={<MessageSquare size={16} />} label="Testimonials" description="Customer reviews" component={<TestimonialsSection />} onDragStart={(ref) => ref && connectors.create(ref, <TestimonialsSection />)} isDark={isDark} />
                    <SectionItem icon={<Users size={16} />} label="Team" description="Team member cards" component={<TeamSection />} onDragStart={(ref) => ref && connectors.create(ref, <TeamSection />)} isDark={isDark} />
                    <SectionItem icon={<Layers size={16} />} label="Clients" description="Client logos and brands" component={<ClientsSection />} onDragStart={(ref) => ref && connectors.create(ref, <ClientsSection />)} isDark={isDark} />
                </CollapsibleSection>

                {/* Pricing & CTA */}
                <CollapsibleSection title="Pricing & CTA" icon={<CreditCard size={14} />} isDark={isDark}>
                    <SectionItem icon={<CreditCard size={16} />} label="Pricing" description="Pricing table with tiers" component={<PricingSection />} onDragStart={(ref) => ref && connectors.create(ref, <PricingSection />)} isDark={isDark} />
                    <SectionItem icon={<MousePointer2 size={16} />} label="Call to Action" description="Prominent CTA with button" component={<CTASection />} onDragStart={(ref) => ref && connectors.create(ref, <CTASection />)} isDark={isDark} />
                    <SectionItem icon={<CreditCard size={16} />} label="Tickets" description="Event ticket pricing" component={<TicketsSection />} onDragStart={(ref) => ref && connectors.create(ref, <TicketsSection />)} isDark={isDark} />
                </CollapsibleSection>

                {/* Blog & Newsletter */}
                <CollapsibleSection title="Blog & Newsletter" icon={<Newspaper size={14} />} isDark={isDark}>
                    <SectionItem icon={<Newspaper size={16} />} label="Blog Grid" description="Article cards in grid" component={<BlogSection />} onDragStart={(ref) => ref && connectors.create(ref, <BlogSection />)} isDark={isDark} />
                    <SectionItem icon={<Mail size={16} />} label="Newsletter" description="Email subscription form" component={<NewsletterSection />} onDragStart={(ref) => ref && connectors.create(ref, <NewsletterSection />)} isDark={isDark} />
                </CollapsibleSection>

                {/* E-commerce */}
                <CollapsibleSection title="E-commerce" icon={<CreditCard size={14} />} isDark={isDark}>
                    <SectionItem icon={<Layers size={16} />} label="Product Showcase" description="Product cards with prices" component={<ProductShowcaseSection />} onDragStart={(ref) => ref && connectors.create(ref, <ProductShowcaseSection />)} isDark={isDark} />
                </CollapsibleSection>

                {/* Restaurant */}
                <CollapsibleSection title="Restaurant" icon={<UtensilsCrossed size={14} />} isDark={isDark}>
                    <SectionItem icon={<UtensilsCrossed size={16} />} label="Menu" description="Restaurant menu with categories" component={<MenuSection />} onDragStart={(ref) => ref && connectors.create(ref, <MenuSection />)} isDark={isDark} />
                    <SectionItem icon={<Calendar size={16} />} label="Reservation" description="Table booking form" component={<ReservationSection />} onDragStart={(ref) => ref && connectors.create(ref, <ReservationSection />)} isDark={isDark} />
                </CollapsibleSection>

                {/* Event */}
                <CollapsibleSection title="Event" icon={<Calendar size={14} />} isDark={isDark}>
                    <SectionItem icon={<Calendar size={16} />} label="Schedule" description="Event timeline with sessions" component={<ScheduleSection />} onDragStart={(ref) => ref && connectors.create(ref, <ScheduleSection />)} isDark={isDark} />
                    <SectionItem icon={<Users size={16} />} label="Speakers" description="Speaker cards with info" component={<SpeakersSection />} onDragStart={(ref) => ref && connectors.create(ref, <SpeakersSection />)} isDark={isDark} />
                    <SectionItem icon={<Layers size={16} />} label="Venue" description="Location details and map" component={<VenueSection />} onDragStart={(ref) => ref && connectors.create(ref, <VenueSection />)} isDark={isDark} />
                </CollapsibleSection>

                {/* Contact */}
                <CollapsibleSection title="Contact" icon={<PhoneCall size={14} />} isDark={isDark}>
                    <SectionItem icon={<PhoneCall size={16} />} label="Contact" description="Contact form with fields" component={<ContactSection />} onDragStart={(ref) => ref && connectors.create(ref, <ContactSection />)} isDark={isDark} />
                    <SectionItem icon={<PanelBottom size={16} />} label="Default Footer" description="Simple website footer" component={<FooterSection />} onDragStart={(ref) => ref && connectors.create(ref, <FooterSection />)} isDark={isDark} />
                </CollapsibleSection>
            </div>
        </div>
    );
};
