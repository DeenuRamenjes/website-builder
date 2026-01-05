"use client";

import React from "react";
import { useEditor, Element } from "@craftjs/core";
import {
    Type,
    MousePointer2,
    Square,
    Image as ImageIcon,
    Heading1,
    LayoutGrid,
    Minus,
    MoveVertical,
    Video as VideoIcon,
    Link2,
    Tag,
    TextCursor,
    ListOrdered,
    Sparkles,
    Layers,
    Zap,
    Images,
    PanelBottom,
    ChevronDown,
    CreditCard,
    Users,
    MessageSquare,
    PhoneCall,
    HelpCircle,
    X
} from "lucide-react";
import { Text } from "../user/Text";
import { Button } from "../user/Button";
import { Container } from "../user/Container";
import { Image } from "../user/Image";
import { Heading } from "../user/Heading";
import { Card } from "../user/Card";
import { Divider } from "../user/Divider";
import { Spacer } from "../user/Spacer";
import { Video } from "../user/Video";
import { Link } from "../user/Link";
import { Badge } from "../user/Badge";
import { Input } from "../user/Input";
import { List } from "../user/List";
import { Icon } from "../user/Icon";
import {
    HeroSection, FeaturesSection, CTASection, GallerySection, FooterSection,
    PricingSection, TestimonialsSection, TeamSection, ContactSection, FAQSection
} from "../user/sections";

interface ToolboxItemProps {
    icon: React.ReactNode;
    label: string;
    onDragStart: (ref: HTMLDivElement | null) => void;
}

const ToolboxItem = ({ icon, label, onDragStart }: ToolboxItemProps) => (
    <div
        ref={(ref) => onDragStart(ref)}
        className="flex flex-col items-center justify-center gap-2 p-4 border hover:border-violet-500/50 rounded-xl cursor-grab active:cursor-grabbing transition-all duration-200 hover:scale-105 hover:shadow-lg hover:shadow-violet-500/10 group"
        style={{
            backgroundColor: 'var(--editor-input-bg)',
            borderColor: 'var(--editor-border)',
        }}
    >
        <div className="group-hover:text-violet-500 transition-colors opacity-60 group-hover:opacity-100">
            {icon}
        </div>
        <span className="text-xs font-medium group-hover:text-violet-500 text-center opacity-80 group-hover:opacity-100">
            {label}
        </span>
    </div>
);

const ToolboxSection = ({
    title,
    children,
    defaultOpen = false,
}: {
    title: string;
    children: React.ReactNode;
    defaultOpen?: boolean;
}) => {
    const [isOpen, setIsOpen] = React.useState(defaultOpen);

    return (
        <div className="border-b" style={{ borderColor: 'var(--editor-border)' }}>
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-full flex items-center justify-between py-3 px-1 hover:opacity-80 transition-opacity group"
            >
                <h3 className="text-[10px] font-bold uppercase tracking-widest opacity-40 group-hover:opacity-60 transition-opacity">
                    {title}
                </h3>
                <ChevronDown
                    size={14}
                    className={`opacity-40 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
                />
            </button>
            <div
                className={`grid grid-cols-2 gap-2 overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-[1000px] mb-4 opacity-100' : 'max-h-0 opacity-0'
                    }`}
            >
                {children}
            </div>
        </div>
    );
};

export const Toolbox = ({ onClose }: { onClose?: () => void }) => {
    const { connectors } = useEditor();

    return (
        <div className="h-full backdrop-blur-xl border-r p-4 overflow-y-auto" style={{ backgroundColor: 'var(--editor-bg)', borderColor: 'var(--editor-border)', color: 'var(--editor-text)' }}>
            <div className="flex items-start justify-between mb-6">
                <div>
                    <h2 className="text-lg font-semibold mb-1">Components</h2>
                    <p className="text-xs opacity-60">Drag and drop to canvas</p>
                </div>
                {onClose && (
                    <button
                        onClick={onClose}
                        className="p-1.5 rounded-lg transition-colors hover:bg-black/10 text-zinc-400 hover:text-zinc-600 dark:hover:bg-white/10 dark:text-zinc-500 dark:hover:text-zinc-300"
                        title="Close Sidebar"
                    >
                        <X size={18} />
                    </button>
                )}
            </div>

            <div className="space-y-1">
                {/* Typography */}
                <ToolboxSection title="Typography" defaultOpen={true}>
                    <ToolboxItem
                        icon={<Type size={20} />}
                        label="Text"
                        onDragStart={(ref) =>
                            ref && connectors.create(ref, <Text text="Edit this text" />)
                        }
                    />
                    <ToolboxItem
                        icon={<Heading1 size={20} />}
                        label="Heading"
                        onDragStart={(ref) =>
                            ref && connectors.create(ref, <Heading text="Heading" level={1} />)
                        }
                    />
                    <ToolboxItem
                        icon={<Link2 size={20} />}
                        label="Link"
                        onDragStart={(ref) =>
                            ref && connectors.create(ref, <Link text="Click here" href="#" />)
                        }
                    />
                    <ToolboxItem
                        icon={<ListOrdered size={20} />}
                        label="List"
                        onDragStart={(ref) =>
                            ref && connectors.create(ref, <List />)
                        }
                    />
                </ToolboxSection>

                {/* Interactive */}
                <ToolboxSection title="Interactive">
                    <ToolboxItem
                        icon={<MousePointer2 size={20} />}
                        label="Button"
                        onDragStart={(ref) =>
                            ref && connectors.create(ref, <Button text="Click me" />)
                        }
                    />
                    <ToolboxItem
                        icon={<TextCursor size={20} />}
                        label="Input"
                        onDragStart={(ref) =>
                            ref && connectors.create(ref, <Input />)
                        }
                    />
                    <ToolboxItem
                        icon={<Tag size={20} />}
                        label="Badge"
                        onDragStart={(ref) =>
                            ref && connectors.create(ref, <Badge text="New" />)
                        }
                    />
                    <ToolboxItem
                        icon={<Sparkles size={20} />}
                        label="Icon"
                        onDragStart={(ref) =>
                            ref && connectors.create(ref, <Icon name="Star" />)
                        }
                    />
                </ToolboxSection>

                {/* Layout */}
                <ToolboxSection title="Layout">
                    <ToolboxItem
                        icon={<Square size={20} />}
                        label="Container"
                        onDragStart={(ref) =>
                            ref &&
                            connectors.create(
                                ref,
                                <Element is={Container} padding={20} canvas />
                            )
                        }
                    />
                    <ToolboxItem
                        icon={<LayoutGrid size={20} />}
                        label="Card"
                        onDragStart={(ref) => ref && connectors.create(ref, <Card />)}
                    />
                    <ToolboxItem
                        icon={<Minus size={20} />}
                        label="Divider"
                        onDragStart={(ref) => ref && connectors.create(ref, <Divider />)}
                    />
                    <ToolboxItem
                        icon={<MoveVertical size={20} />}
                        label="Spacer"
                        onDragStart={(ref) => ref && connectors.create(ref, <Spacer />)}
                    />
                </ToolboxSection>

                {/* Media */}
                <ToolboxSection title="Media">
                    <ToolboxItem
                        icon={<ImageIcon size={20} />}
                        label="Image"
                        onDragStart={(ref) => ref && connectors.create(ref, <Image />)}
                    />
                    <ToolboxItem
                        icon={<VideoIcon size={20} />}
                        label="Video"
                        onDragStart={(ref) => ref && connectors.create(ref, <Video />)}
                    />
                </ToolboxSection>
            </div>
        </div>
    );
};
