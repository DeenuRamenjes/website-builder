"use client";

import React, { useCallback, useEffect } from "react";
import { useNode, Element } from "@craftjs/core";
import { Container } from "../../Container";
import { Heading } from "../../Heading";
import { Text } from "../../Text";
import { Avatar } from "../../Avatar";
import { Spacer } from "../../Spacer";
import {
    createUniversalSettings,
    commonPropMeta,
    PropMetaMap,
    PROP_GROUPS,
    commonCardStyleMeta,
    defaultCardStyleProps,
} from "../../../editor/settings";
import { useAnimation, UseAnimationProps } from "../../../../hooks/useAnimation";

// Generate unique ID for new items
const generateId = () => Math.random().toString(36).substring(2, 10);

interface TeamMember {
    id: string;
    name: string;
    role: string;
    initials: string;
}

interface TeamSectionProps {
    backgroundColor?: string;
    paddingTop?: number;
    paddingBottom?: number;
    containerWidth?: number;
    cardBgColor?: string;
    cardPadding?: number;
    cardBorderRadius?: number;
    cardBorder?: string;
    cardShadow?: string;
    cardGap?: number;
    accentColor?: string;
    avatarBgColor?: string;
    avatarSize?: number;
    nameColor?: string;
    nameSize?: number;
    roleColor?: string;
    roleSize?: number;
    members?: TeamMember[];
}

interface FullTeamSectionProps extends TeamSectionProps, UseAnimationProps { }

export const TeamCardItem = ({
    name, role, initials,
    cardBgColor, cardPadding, cardBorderRadius, cardBorder, cardShadow,
    accentColor, avatarBgColor, avatarSize, nameColor, nameSize, roleColor, roleSize,
    memberId
}: any) => {
    const { connectors: { connect, drag } } = useNode();

    return (
        <div
            ref={(ref) => { if (ref) connect(drag(ref)); }}
            style={{
                backgroundColor: cardBgColor,
                padding: `${cardPadding}px`,
                borderRadius: `${cardBorderRadius}px`,
                border: cardBorder,
                boxShadow: cardShadow,
                flex: '1',
                minWidth: '280px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '12px',
                cursor: 'pointer'
            }}
        >
            <Avatar
                initials={initials}
                size={avatarSize}
                backgroundColor={avatarBgColor}
                textColor={accentColor}
            />
            <div style={{ fontSize: `${nameSize}px`, fontWeight: 'bold', color: nameColor, textAlign: 'center' }}>{name}</div>
            <div style={{ fontSize: `${roleSize}px`, color: roleColor, textAlign: 'center' }}>{role}</div>

            <Element id={`team-canvas-${memberId}`} is={Container} backgroundColor="transparent" padding={0} canvas />
        </div>
    );
};

TeamCardItem.craft = {
    displayName: "TeamCardItem",
    props: {},
    rules: {
        canDrag: () => true,
    }
};

const propMeta: PropMetaMap = {
    backgroundColor: { type: 'color', label: 'Background Color', group: PROP_GROUPS.COLORS },
    paddingTop: { type: 'range', label: 'Padding Top', group: PROP_GROUPS.LAYOUT, min: 0, max: 200, step: 4 },
    paddingBottom: { type: 'range', label: 'Padding Bottom', group: PROP_GROUPS.LAYOUT, min: 0, max: 200, step: 4 },
    containerWidth: { type: 'range', label: 'Container Width', group: PROP_GROUPS.LAYOUT, min: 800, max: 1600, step: 10 },
    ...commonCardStyleMeta,
    avatarBgColor: { type: 'color', label: 'Avatar Background', group: PROP_GROUPS.COLORS },
    accentColor: { type: 'color', label: 'Accent Color', group: PROP_GROUPS.COLORS },
    avatarSize: { type: 'range', label: 'Avatar Size', group: PROP_GROUPS.LAYOUT, min: 64, max: 200, step: 8 },
    nameColor: { type: 'color', label: 'Name Color', group: PROP_GROUPS.TYPOGRAPHY },
    nameSize: { type: 'range', label: 'Name Size', group: PROP_GROUPS.TYPOGRAPHY, min: 14, max: 28, step: 1 },
    roleColor: { type: 'color', label: 'Role Color', group: PROP_GROUPS.TYPOGRAPHY },
    roleSize: { type: 'range', label: 'Role Size', group: PROP_GROUPS.TYPOGRAPHY, min: 12, max: 20, step: 1 },
    members: {
        type: 'array', label: 'Team Members', group: PROP_GROUPS.ITEMS,
        arrayItemSchema: {
            id: { type: 'hidden', label: 'ID' },
            name: { type: 'text', label: 'Name' },
            role: { type: 'text', label: 'Role' },
            initials: { type: 'text', label: 'Initials' },
        },
        onAddItem: (item: Partial<TeamMember>) => ({ ...item, id: generateId() }),
    },
    ...commonPropMeta.animationProps,
};

const defaultProps = {
    backgroundColor: "var(--section-bg)",
    paddingTop: 80,
    paddingBottom: 80,
    containerWidth: 1152,
    ...defaultCardStyleProps,
    cardBgColor: "transparent",
    cardGap: 48,
    accentColor: "#7c3aed",
    avatarBgColor: "rgba(124, 58, 237, 0.1)",
    avatarSize: 128,
    nameColor: "var(--section-text)",
    nameSize: 20,
    roleColor: "var(--section-text-muted)",
    roleSize: 14,
    members: [
        { id: "tm-1", name: "Sarah Johnson", role: "Lead Designer", initials: "SJ" },
        { id: "tm-2", name: "David Chen", role: "Technical Architect", initials: "DC" },
        { id: "tm-3", name: "Elena Rodriguez", role: "Product Manager", initials: "ER" },
        { id: "tm-4", name: "James Wilson", role: "Marketing Director", initials: "JW" }
    ],
};

export const TeamSection = ({
    ...animationProps
}: Partial<FullTeamSectionProps>) => {
    const {
        id: sectionId,
        connectors: { connect, drag },
        backgroundColor, paddingTop, paddingBottom, containerWidth,
        cardBgColor, cardPadding, cardBorderRadius, cardBorder, cardShadow, cardGap,
        accentColor, avatarBgColor, avatarSize, nameColor, nameSize, roleColor, roleSize,
        members,
        actions: { setProp },
    } = useNode((node) => ({
        backgroundColor: node.data.props.backgroundColor ?? defaultProps.backgroundColor,
        paddingTop: node.data.props.paddingTop ?? defaultProps.paddingTop,
        paddingBottom: node.data.props.paddingBottom ?? defaultProps.paddingBottom,
        containerWidth: node.data.props.containerWidth ?? defaultProps.containerWidth,
        cardBgColor: node.data.props.cardBgColor ?? defaultProps.cardBgColor,
        cardPadding: node.data.props.cardPadding ?? defaultProps.cardPadding,
        cardBorderRadius: node.data.props.cardBorderRadius ?? defaultProps.cardBorderRadius,
        cardBorder: node.data.props.cardBorder ?? defaultProps.cardBorder,
        cardShadow: node.data.props.cardShadow ?? defaultProps.cardShadow,
        cardGap: node.data.props.cardGap ?? defaultProps.cardGap,
        accentColor: node.data.props.accentColor ?? defaultProps.accentColor,
        avatarBgColor: node.data.props.avatarBgColor ?? defaultProps.avatarBgColor,
        avatarSize: node.data.props.avatarSize ?? defaultProps.avatarSize,
        nameColor: node.data.props.nameColor ?? defaultProps.nameColor,
        nameSize: node.data.props.nameSize ?? defaultProps.nameSize,
        roleColor: node.data.props.roleColor ?? defaultProps.roleColor,
        roleSize: node.data.props.roleSize ?? defaultProps.roleSize,
        members: node.data.props.members ?? defaultProps.members,
    }));

    const { elementRef, animationStyles, animationClassName } = useAnimation(animationProps);
    const nodeRef = useCallback((node: HTMLElement | null) => { if (node) connect(drag(node)); }, [connect, drag]);

    // Ensure all members have IDs
    useEffect(() => {
        const needsIds = members.some((m: TeamMember) => !m.id);
        if (needsIds) {
            setProp((props: Record<string, unknown>) => {
                props.members = (props.members as TeamMember[]).map(m => m.id ? m : { ...m, id: generateId() });
            });
        }
    }, [members, setProp]);

    return (
        <section
            ref={(node) => { nodeRef(node); elementRef.current = node; }}
            className={animationClassName}
            style={{ backgroundColor, paddingTop: `${paddingTop}px`, paddingBottom: `${paddingBottom}px`, paddingLeft: '32px', paddingRight: '32px', ...animationStyles }}
        >
            <div style={{ maxWidth: `${containerWidth}px` }} className="mx-auto">
                <Element is={Container} id={`team-header-${sectionId}`} backgroundColor="transparent" padding={0} flexDirection="column" alignItems="center" gap={12} canvas>
                    <Element is={Heading} id={`team-title-${sectionId}`} text="Meet Our Experts" level={2} textAlign="center" color="var(--section-text)" />
                    <Element is={Text} id={`team-subtitle-${sectionId}`} text="The passionate people behind our success" fontSize={18} textAlign="center" color="var(--section-text-muted)" />
                </Element>

                <Element is={Spacer} id={`team-spacer-${sectionId}`} height={48} />

                <div
                    style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        gap: `${cardGap}px`,
                        justifyContent: 'center'
                    }}
                >
                    {members.map((member: TeamMember) => (
                        <Element
                            key={member.id}
                            id={`team-card-${member.id}`}
                            is={TeamCardItem}
                            name={member.name}
                            role={member.role}
                            initials={member.initials}
                            cardBgColor={cardBgColor}
                            cardPadding={cardPadding}
                            cardBorderRadius={cardBorderRadius}
                            cardBorder={cardBorder}
                            cardShadow={cardShadow}
                            accentColor={accentColor}
                            avatarBgColor={avatarBgColor}
                            avatarSize={avatarSize}
                            nameColor={nameColor}
                            nameSize={nameSize}
                            roleColor={roleColor}
                            roleSize={roleSize}
                            memberId={member.id}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

TeamSection.craft = {
    displayName: "Team Section",
    props: defaultProps,
    related: { settings: createUniversalSettings(propMeta) },
};
