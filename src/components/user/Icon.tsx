"use client";

import React, { useCallback } from "react";
import { useNode } from "@craftjs/core";
import { createUniversalSettings, commonPropMeta, PROP_GROUPS } from "../editor/settings";
import {
    Star, Heart, Check, X, Plus, Minus, Search, Settings,
    User, Mail, Phone, Home, ArrowRight, ArrowLeft, ChevronRight,
    ChevronDown, Menu, MoreHorizontal, Edit, Trash, Download,
    Upload, Share, Copy, Link, ExternalLink, Globe, MapPin,
    Calendar, Clock, Bell, MessageCircle, Send, Image, Camera,
    Play, Pause, Volume2, Wifi, Bluetooth, Battery, Zap,
    Shield, Lock, Unlock, Eye, EyeOff, ThumbsUp, Award, Gift,
    LucideIcon
} from "lucide-react";

interface IconProps {
    name: string;
    size: number;
    color: string;
    strokeWidth: number;
}

const iconMap: Record<string, LucideIcon> = {
    Star, Heart, Check, X, Plus, Minus, Search, Settings,
    User, Mail, Phone, Home, ArrowRight, ArrowLeft, ChevronRight,
    ChevronDown, Menu, MoreHorizontal, Edit, Trash, Download,
    Upload, Share, Copy, Link, ExternalLink, Globe, MapPin,
    Calendar, Clock, Bell, MessageCircle, Send, Image, Camera,
    Play, Pause, Volume2, Wifi, Bluetooth, Battery, Zap,
    Shield, Lock, Unlock, Eye, EyeOff, ThumbsUp, Award, Gift,
};

const availableIcons = Object.keys(iconMap);

export const Icon = ({
    name = "Star",
    size = 24,
    color = "#7c3aed",
    strokeWidth = 2,
}: Partial<IconProps>) => {
    const {
        connectors: { connect, drag },
        selected,
    } = useNode((state) => ({
        selected: state.events.selected,
    }));

    const ref = useCallback(
        (node: HTMLDivElement | null) => {
            if (node) {
                connect(drag(node));
            }
        },
        [connect, drag]
    );

    const IconComponent = iconMap[name] || Star;

    return (
        <div
            ref={ref}
            className={`inline-flex items-center justify-center transition-all duration-200 craft-node ${selected ? "outline outline-2 outline-violet-500 outline-offset-2" : ""
                }`}
        >
            <IconComponent size={size} color={color} strokeWidth={strokeWidth} />
        </div>
    );
};

const propMeta = {
    name: {
        type: 'select' as const,
        label: 'Icon',
        group: PROP_GROUPS.CONTENT,
        options: availableIcons.map(name => ({ label: name, value: name })),
    },
    size: {
        type: 'range' as const,
        label: 'Size',
        group: PROP_GROUPS.STYLE,
        min: 16,
        max: 96,
        step: 1,
    },
    color: commonPropMeta.color,
    strokeWidth: {
        type: 'range' as const,
        label: 'Stroke Width',
        group: PROP_GROUPS.STYLE,
        min: 1,
        max: 4,
        step: 0.5,
    },
};

Icon.craft = {
    props: {
        name: "Star",
        size: 24,
        color: "#7c3aed",
        strokeWidth: 2,
    },
    related: {
        settings: createUniversalSettings(propMeta),
    },
    displayName: "Icon",
};
