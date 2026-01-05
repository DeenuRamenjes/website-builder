// Prop metadata types for universal settings system

export type PropType =
    | 'text'
    | 'textarea'
    | 'color'
    | 'number'
    | 'range'
    | 'select'
    | 'toggle'
    | 'image'
    | 'array'
    | 'spacing'
    | 'fontWeight'
    | 'textAlign'
    | 'fontSize'
    | 'icon'
    | 'buttonVariant'
    | 'animation'
    | 'hoverAnimation'
    | 'hidden';

export interface PropMeta {
    type: PropType;
    label: string;
    group?: string;
    placeholder?: string;
    min?: number;
    max?: number;
    step?: number;
    options?: { label: string; value: string }[];
    arrayItemSchema?: Record<string, PropMeta>;
    condition?: (props: Record<string, unknown>) => boolean;
    description?: string;
    onAddItem?: (item: any) => any;
}

export type PropMetaMap = Record<string, PropMeta>;

// Standard groups for consistent organization
export const PROP_GROUPS = {
    CONTENT: 'Content',
    TYPOGRAPHY: 'Typography',
    COLORS: 'Colors',
    LAYOUT: 'Layout',
    MEDIA: 'Media',
    BUTTON: 'Button',
    ITEMS: 'Items',
    STYLE: 'Style',
    ANIMATIONS: 'Animations',
    HOVER: 'Hover Effects',
} as const;

// Standard prop metadata templates for reuse
export const commonPropMeta = {
    // Content props
    text: {
        type: 'text' as const,
        label: 'Text',
        group: PROP_GROUPS.CONTENT,
    },
    title: {
        type: 'text' as const,
        label: 'Title',
        group: PROP_GROUPS.CONTENT,
    },
    subtitle: {
        type: 'textarea' as const,
        label: 'Subtitle',
        group: PROP_GROUPS.CONTENT,
    },
    description: {
        type: 'textarea' as const,
        label: 'Description',
        group: PROP_GROUPS.CONTENT,
    },
    placeholder: {
        type: 'text' as const,
        label: 'Placeholder',
        group: PROP_GROUPS.CONTENT,
    },

    // Typography props
    fontSize: {
        type: 'fontSize' as const,
        label: 'Font Size',
        group: PROP_GROUPS.TYPOGRAPHY,
    },
    fontWeight: {
        type: 'fontWeight' as const,
        label: 'Font Weight',
        group: PROP_GROUPS.TYPOGRAPHY,
    },
    textAlign: {
        type: 'textAlign' as const,
        label: 'Text Align',
        group: PROP_GROUPS.TYPOGRAPHY,
    },
    lineHeight: {
        type: 'range' as const,
        label: 'Line Height',
        group: PROP_GROUPS.TYPOGRAPHY,
        min: 1,
        max: 3,
        step: 0.1,
    },
    letterSpacing: {
        type: 'range' as const,
        label: 'Letter Spacing',
        group: PROP_GROUPS.TYPOGRAPHY,
        min: -2,
        max: 10,
        step: 0.5,
    },

    // Color props
    backgroundColor: {
        type: 'color' as const,
        label: 'Background',
        group: PROP_GROUPS.COLORS,
    },
    textColor: {
        type: 'color' as const,
        label: 'Text Color',
        group: PROP_GROUPS.COLORS,
    },
    color: {
        type: 'color' as const,
        label: 'Color',
        group: PROP_GROUPS.COLORS,
    },
    titleColor: {
        type: 'color' as const,
        label: 'Title Color',
        group: PROP_GROUPS.COLORS,
    },
    accentColor: {
        type: 'color' as const,
        label: 'Accent Color',
        group: PROP_GROUPS.COLORS,
    },
    cardBgColor: {
        type: 'color' as const,
        label: 'Card Background',
        group: PROP_GROUPS.COLORS,
    },

    // Layout props
    padding: {
        type: 'range' as const,
        label: 'Padding',
        group: PROP_GROUPS.LAYOUT,
        min: 0,
        max: 120,
        step: 4,
    },
    gap: {
        type: 'range' as const,
        label: 'Gap',
        group: PROP_GROUPS.LAYOUT,
        min: 0,
        max: 64,
        step: 4,
    },
    borderRadius: {
        type: 'range' as const,
        label: 'Border Radius',
        group: PROP_GROUPS.LAYOUT,
        min: 0,
        max: 48,
        step: 2,
    },
    width: {
        type: 'text' as const,
        label: 'Width',
        group: PROP_GROUPS.LAYOUT,
        placeholder: 'auto, 100%, 200px',
    },
    height: {
        type: 'text' as const,
        label: 'Height',
        group: PROP_GROUPS.LAYOUT,
        placeholder: 'auto, 100%, 200px',
    },
    minHeight: {
        type: 'range' as const,
        label: 'Min Height',
        group: PROP_GROUPS.LAYOUT,
        min: 0,
        max: 800,
        step: 20,
    },

    // Media props
    imageUrl: {
        type: 'image' as const,
        label: 'Image URL',
        group: PROP_GROUPS.MEDIA,
        placeholder: 'https://example.com/image.jpg',
    },
    src: {
        type: 'image' as const,
        label: 'Image',
        group: PROP_GROUPS.MEDIA,
    },
    imageAlt: {
        type: 'text' as const,
        label: 'Alt Text',
        group: PROP_GROUPS.MEDIA,
        placeholder: 'Describe the image',
    },
    imageFit: {
        type: 'select' as const,
        label: 'Image Fit',
        group: PROP_GROUPS.MEDIA,
        options: [
            { label: 'Cover', value: 'cover' },
            { label: 'Contain', value: 'contain' },
            { label: 'Fill', value: 'fill' },
            { label: 'None', value: 'none' },
        ],
    },

    // Button props
    buttonText: {
        type: 'text' as const,
        label: 'Button Text',
        group: PROP_GROUPS.BUTTON,
    },
    buttonVariant: {
        type: 'buttonVariant' as const,
        label: 'Button Style',
        group: PROP_GROUPS.BUTTON,
    },
    buttonSize: {
        type: 'select' as const,
        label: 'Button Size',
        group: PROP_GROUPS.BUTTON,
        options: [
            { label: 'Small', value: 'sm' },
            { label: 'Medium', value: 'md' },
            { label: 'Large', value: 'lg' },
        ],
    },
    fullWidth: {
        type: 'toggle' as const,
        label: 'Full Width',
        group: PROP_GROUPS.BUTTON,
    },

    // Icon props
    icon: {
        type: 'icon' as const,
        label: 'Icon',
        group: PROP_GROUPS.STYLE,
    },
    iconSize: {
        type: 'range' as const,
        label: 'Icon Size',
        group: PROP_GROUPS.STYLE,
        min: 12,
        max: 64,
        step: 2,
    },

    // Style props
    opacity: {
        type: 'range' as const,
        label: 'Opacity',
        group: PROP_GROUPS.STYLE,
        min: 0,
        max: 100,
        step: 5,
    },
    shadow: {
        type: 'select' as const,
        label: 'Shadow',
        group: PROP_GROUPS.STYLE,
        options: [
            { label: 'None', value: 'none' },
            { label: 'Small', value: 'sm' },
            { label: 'Medium', value: 'md' },
            { label: 'Large', value: 'lg' },
            { label: 'Extra Large', value: 'xl' },
        ],
    },

    // Animation props
    animation: {
        type: 'select' as const,
        label: 'Animation',
        group: PROP_GROUPS.ANIMATIONS,
        options: [
            { label: 'None', value: 'none' },
            { label: 'Fade In', value: 'fade-in' },
            { label: 'Fade In Up', value: 'fade-in-up' },
            { label: 'Fade In Down', value: 'fade-in-down' },
            { label: 'Fade In Left', value: 'fade-in-left' },
            { label: 'Fade In Right', value: 'fade-in-right' },
            { label: 'Zoom In', value: 'zoom-in' },
            { label: 'Zoom Out', value: 'zoom-out' },
            { label: 'Slide Up', value: 'slide-up' },
            { label: 'Slide Down', value: 'slide-down' },
            { label: 'Bounce', value: 'bounce' },
            { label: 'Pulse', value: 'pulse' },
            { label: 'Float', value: 'float' },
        ],
    },
    animationDuration: {
        type: 'range' as const,
        label: 'Duration (ms)',
        group: PROP_GROUPS.ANIMATIONS,
        min: 0,
        max: 5000,
        step: 100,
    },
    animationDelay: {
        type: 'range' as const,
        label: 'Delay (ms)',
        group: PROP_GROUPS.ANIMATIONS,
        min: 0,
        max: 5000,
        step: 100,
    },
    animationIterationCount: {
        type: 'select' as const,
        label: 'Iteration',
        group: PROP_GROUPS.ANIMATIONS,
        options: [
            { label: 'Once', value: '1' },
            { label: 'Infinite', value: 'infinite' },
        ],
    },
    animationTimingFunction: {
        type: 'select' as const,
        label: 'Easing',
        group: PROP_GROUPS.ANIMATIONS,
        options: [
            { label: 'Linear', value: 'linear' },
            { label: 'Ease In', value: 'ease-in' },
            { label: 'Ease Out', value: 'ease-out' },
            { label: 'Ease In Out', value: 'ease-in-out' },
        ],
    },

    // Hover Animation props
    hoverAnimation: {
        type: 'select' as const,
        label: 'Hover Animation',
        group: PROP_GROUPS.HOVER,
        options: [
            { label: 'None', value: 'none' },
            { label: 'Grow', value: 'grow' },
            { label: 'Shrink', value: 'shrink' },
            { label: 'Float', value: 'float' },
            { label: 'Glow', value: 'glow' },
            { label: 'Shadow', value: 'shadow' },
            { label: 'Rotate', value: 'rotate' },
            { label: 'Lift', value: 'lift' },
        ],
    },
    hoverScale: {
        type: 'range' as const,
        label: 'Hover Scale',
        group: PROP_GROUPS.HOVER,
        min: 0.5,
        max: 1.5,
        step: 0.05,
        condition: (props: any) => props.hoverAnimation === 'grow' || props.hoverAnimation === 'shrink',
    },

    // Scroll Animation props
    animateOnScroll: {
        type: 'toggle' as const,
        label: 'Animate on Scroll',
        group: PROP_GROUPS.ANIMATIONS,
    },
    scrollThreshold: {
        type: 'range' as const,
        label: 'Scroll Threshold',
        group: PROP_GROUPS.ANIMATIONS,
        min: 0,
        max: 1,
        step: 0.1,
        condition: (props: any) => !!props.animateOnScroll,
    },

    // Template for all animation props
    animationProps: {
        animation: {
            type: 'select' as const,
            label: 'Animation',
            group: PROP_GROUPS.ANIMATIONS,
            options: [
                { label: 'None', value: 'none' },
                { label: 'Fade In', value: 'fade-in' },
                { label: 'Fade In Up', value: 'fade-in-up' },
                { label: 'Fade In Down', value: 'fade-in-down' },
                { label: 'Fade In Left', value: 'fade-in-left' },
                { label: 'Fade In Right', value: 'fade-in-right' },
                { label: 'Zoom In', value: 'zoom-in' },
                { label: 'Zoom Out', value: 'zoom-out' },
                { label: 'Slide Up', value: 'slide-up' },
                { label: 'Slide Down', value: 'slide-down' },
                { label: 'Bounce', value: 'bounce' },
                { label: 'Pulse', value: 'pulse' },
                { label: 'Float', value: 'float' },
            ],
        },
        animationDuration: {
            type: 'range' as const,
            label: 'Duration (ms)',
            group: PROP_GROUPS.ANIMATIONS,
            min: 0,
            max: 5000,
            step: 100,
        },
        animationDelay: {
            type: 'range' as const,
            label: 'Delay (ms)',
            group: PROP_GROUPS.ANIMATIONS,
            min: 0,
            max: 5000,
            step: 100,
        },
        animationIterationCount: {
            type: 'select' as const,
            label: 'Iteration',
            group: PROP_GROUPS.ANIMATIONS,
            options: [
                { label: 'Once', value: '1' },
                { label: 'Infinite', value: 'infinite' },
            ],
        },
        animationTimingFunction: {
            type: 'select' as const,
            label: 'Easing',
            group: PROP_GROUPS.ANIMATIONS,
            options: [
                { label: 'Linear', value: 'linear' },
                { label: 'Ease In', value: 'ease-in' },
                { label: 'Ease Out', value: 'ease-out' },
                { label: 'Ease In Out', value: 'ease-in-out' },
            ],
        },
        animateOnScroll: {
            type: 'toggle' as const,
            label: 'Animate on Scroll',
            group: PROP_GROUPS.ANIMATIONS,
        },
        scrollThreshold: {
            type: 'range' as const,
            label: 'Scroll Threshold',
            group: PROP_GROUPS.ANIMATIONS,
            min: 0,
            max: 1,
            step: 0.1,
            condition: (props: any) => !!props.animateOnScroll,
        },
        hoverAnimation: {
            type: 'select' as const,
            label: 'Hover Animation',
            group: PROP_GROUPS.HOVER,
            options: [
                { label: 'None', value: 'none' },
                { label: 'Grow', value: 'grow' },
                { label: 'Shrink', value: 'shrink' },
                { label: 'Float', value: 'float' },
                { label: 'Glow', value: 'glow' },
                { label: 'Shadow', value: 'shadow' },
                { label: 'Rotate', value: 'rotate' },
                { label: 'Lift', value: 'lift' },
            ],
        },
        hoverScale: {
            type: 'range' as const,
            label: 'Hover Scale',
            group: PROP_GROUPS.HOVER,
            min: 0.5,
            max: 1.5,
            step: 0.05,
            condition: (props: any) => props.hoverAnimation === 'grow' || props.hoverAnimation === 'shrink',
        },
    },
};

// CSS variable to hex color mapping (common theme colors)
export const CSS_VAR_COLORS: Record<string, string> = {
    'var(--section-bg)': '#0a0a0a',
    'var(--section-bg-alt)': '#18181b',
    'var(--section-text)': '#ffffff',
    'var(--section-text-muted)': '#a1a1aa',
    'var(--section-card-bg)': '#27272a',
    'var(--primary-color)': '#7c3aed',
    'var(--secondary-color)': '#a78bfa',
    'transparent': 'rgba(0,0,0,0)',
};

// Helper to convert CSS variable to display color
export const cssVarToColor = (value: string): string => {
    if (!value) return '#000000';
    if (value.startsWith('var(')) {
        return CSS_VAR_COLORS[value] || '#000000';
    }
    return value;
};

// Helper to check if a value is a CSS variable
export const isCssVar = (value: string): boolean => {
    return typeof value === 'string' && value.startsWith('var(');
};

/**
 * Common card styling propMeta - spread into any section's propMeta that has array items
 * Usage: const propMeta = { ...otherProps, ...commonCardStyleMeta };
 */
export const commonCardStyleMeta: PropMetaMap = {
    cardBgColor: {
        type: 'color',
        label: 'Card Background',
        group: PROP_GROUPS.COLORS,
    },
    cardPadding: {
        type: 'range',
        label: 'Card Padding',
        group: PROP_GROUPS.LAYOUT,
        min: 8,
        max: 64,
        step: 4,
    },
    cardBorderRadius: {
        type: 'range',
        label: 'Card Border Radius',
        group: PROP_GROUPS.LAYOUT,
        min: 0,
        max: 32,
        step: 2,
    },
    cardBorder: {
        type: 'text',
        label: 'Card Border',
        group: PROP_GROUPS.LAYOUT,
    },
    cardShadow: {
        type: 'select',
        label: 'Card Shadow',
        group: PROP_GROUPS.LAYOUT,
        options: [
            { label: 'None', value: 'none' },
            { label: 'Small', value: '0 2px 8px rgba(0,0,0,0.1)' },
            { label: 'Medium', value: '0 4px 16px rgba(0,0,0,0.15)' },
            { label: 'Large', value: '0 8px 32px rgba(0,0,0,0.2)' },
        ],
    },
    cardGap: {
        type: 'range',
        label: 'Card Gap',
        group: PROP_GROUPS.LAYOUT,
        min: 8,
        max: 48,
        step: 4,
    },
};

/**
 * Common text styling propMeta for array item content
 */
export const commonItemTextMeta: PropMetaMap = {
    primaryTextColor: {
        type: 'color',
        label: 'Primary Text Color',
        group: PROP_GROUPS.TYPOGRAPHY,
    },
    primaryTextSize: {
        type: 'range',
        label: 'Primary Text Size',
        group: PROP_GROUPS.TYPOGRAPHY,
        min: 12,
        max: 32,
        step: 1,
    },
    secondaryTextColor: {
        type: 'color',
        label: 'Secondary Text Color',
        group: PROP_GROUPS.TYPOGRAPHY,
    },
    secondaryTextSize: {
        type: 'range',
        label: 'Secondary Text Size',
        group: PROP_GROUPS.TYPOGRAPHY,
        min: 10,
        max: 24,
        step: 1,
    },
    accentColor: {
        type: 'color',
        label: 'Accent Color',
        group: PROP_GROUPS.COLORS,
    },
};

/**
 * Default values for card styling props
 */
export const defaultCardStyleProps = {
    cardBgColor: "var(--section-card-bg)",
    cardPadding: 32,
    cardBorderRadius: 16,
    cardBorder: "none",
    cardShadow: "none",
    cardGap: 16,
};

/**
 * Default values for item text styling props
 */
export const defaultItemTextProps = {
    primaryTextColor: "var(--section-text)",
    primaryTextSize: 16,
    secondaryTextColor: "var(--section-text-muted)",
    secondaryTextSize: 14,
    accentColor: "#7c3aed",
};
