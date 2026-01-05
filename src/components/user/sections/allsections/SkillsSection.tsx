"use client";

import React, { useCallback } from "react";
import { useNode, Element } from "@craftjs/core";
import { Container } from "../../Container";
import { Heading } from "../../Heading";
import { Text } from "../../Text";
import { Spacer } from "../../Spacer";
import { DynamicItemsGrid } from "../../DynamicCard";
import { createUniversalSettings, commonPropMeta, PropMetaMap, PROP_GROUPS } from "../../../editor/settings";
import { useAnimation, UseAnimationProps } from "../../../../hooks/useAnimation";

interface SkillItem { name: string; percentage: number; }

interface SkillsSectionProps {
    backgroundColor?: string;
    paddingTop?: number;
    paddingBottom?: number;
    containerWidth?: number;
    accentColor?: string;
    barBgColor?: string;
    barHeight?: number;
    skillNameColor?: string;
    skillNameSize?: number;
    skills?: SkillItem[];
}

interface FullSkillsSectionProps extends SkillsSectionProps, UseAnimationProps { }

const propMeta: PropMetaMap = {
    backgroundColor: { type: 'color', label: 'Background Color', group: PROP_GROUPS.COLORS },
    paddingTop: { type: 'range', label: 'Padding Top', group: PROP_GROUPS.LAYOUT, min: 0, max: 200, step: 4 },
    paddingBottom: { type: 'range', label: 'Padding Bottom', group: PROP_GROUPS.LAYOUT, min: 0, max: 200, step: 4 },
    containerWidth: { type: 'range', label: 'Container Width', group: PROP_GROUPS.LAYOUT, min: 400, max: 1200, step: 10 },
    accentColor: { type: 'color', label: 'Accent Color', group: PROP_GROUPS.COLORS },
    barBgColor: { type: 'color', label: 'Bar Background', group: PROP_GROUPS.COLORS },
    barHeight: { type: 'range', label: 'Bar Height', group: PROP_GROUPS.LAYOUT, min: 4, max: 24, step: 2 },
    skillNameColor: { type: 'color', label: 'Skill Name Color', group: PROP_GROUPS.TYPOGRAPHY },
    skillNameSize: { type: 'range', label: 'Skill Name Size', group: PROP_GROUPS.TYPOGRAPHY, min: 12, max: 24, step: 1 },
    skills: {
        type: 'array', label: 'Skills List', group: PROP_GROUPS.ITEMS,
        arrayItemSchema: {
            name: { type: 'text', label: 'Skill Name' },
            percentage: { type: 'range', label: 'Skill Percentage', min: 0, max: 100, step: 1 },
        }
    },
    ...commonPropMeta.animationProps,
};

const defaultProps = {
    backgroundColor: "var(--section-bg-alt)",
    paddingTop: 80,
    paddingBottom: 80,
    containerWidth: 896,
    accentColor: "#7c3aed",
    barBgColor: "var(--section-card-bg)",
    barHeight: 12,
    skillNameColor: "var(--section-text)",
    skillNameSize: 16,
    skills: [
        { name: "React / Next.js", percentage: 95 },
        { name: "Node.js", percentage: 90 },
        { name: "TypeScript", percentage: 85 },
        { name: "UI/UX Design", percentage: 88 }
    ],
};

export const SkillsSection = ({ ...animationProps }: Partial<FullSkillsSectionProps>) => {
    const {
        connectors: { connect, drag },
        backgroundColor, paddingTop, paddingBottom, containerWidth,
        accentColor, barBgColor, barHeight, skillNameColor, skillNameSize, skills,
        actions: { setProp },
    } = useNode((node) => ({
        backgroundColor: node.data.props.backgroundColor ?? defaultProps.backgroundColor,
        paddingTop: node.data.props.paddingTop ?? defaultProps.paddingTop,
        paddingBottom: node.data.props.paddingBottom ?? defaultProps.paddingBottom,
        containerWidth: node.data.props.containerWidth ?? defaultProps.containerWidth,
        accentColor: node.data.props.accentColor ?? defaultProps.accentColor,
        barBgColor: node.data.props.barBgColor ?? defaultProps.barBgColor,
        barHeight: node.data.props.barHeight ?? defaultProps.barHeight,
        skillNameColor: node.data.props.skillNameColor ?? defaultProps.skillNameColor,
        skillNameSize: node.data.props.skillNameSize ?? defaultProps.skillNameSize,
        skills: node.data.props.skills ?? defaultProps.skills,
    }));

    const { elementRef, animationStyles, animationClassName } = useAnimation(animationProps);
    const nodeRef = useCallback((node: HTMLElement | null) => { if (node) connect(drag(node)); }, [connect, drag]);
    const handleClick = (index: number) => { setProp((props: Record<string, unknown>) => { props.selectedItemIndex = index; }); };

    return (
        <section ref={(node) => { nodeRef(node); elementRef.current = node; }} className={animationClassName}
            style={{ backgroundColor, paddingTop: `${paddingTop}px`, paddingBottom: `${paddingBottom}px`, paddingLeft: '32px', paddingRight: '32px', ...animationStyles }}>
            <div style={{ maxWidth: `${containerWidth}px` }} className="mx-auto">
                <Element is={Container} id="skills-header" backgroundColor="transparent" padding={0} flexDirection="column" alignItems="center" gap={12} canvas>
                    <Element is={Heading} id="skills-title" text="Skills & Expertise" level={2} textAlign="center" color="var(--section-text)" />
                    <Element is={Text} id="skills-subtitle" text="Technologies and tools I work with" fontSize={18} textAlign="center" color="var(--section-text-muted)" />
                </Element>
                <Element is={Spacer} id="skills-spacer" height={48} />
                <DynamicItemsGrid gap={24}>
                    {skills.map((skill: SkillItem, index: number) => (
                        <div key={index} onClick={() => handleClick(index)} style={{ width: '100%', cursor: 'pointer', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                <span style={{ fontSize: `${skillNameSize}px`, fontWeight: 500, color: skillNameColor }}>{skill.name}</span>
                                <span style={{ fontSize: '14px', color: 'var(--section-text-muted)' }}>{skill.percentage}%</span>
                            </div>
                            <div style={{ height: `${barHeight}px`, borderRadius: '999px', overflow: 'hidden', backgroundColor: barBgColor }}>
                                <div style={{ height: '100%', width: `${skill.percentage}%`, borderRadius: '999px', background: `linear-gradient(90deg, ${accentColor} 0%, #ec4899 100%)` }} />
                            </div>
                        </div>
                    ))}
                </DynamicItemsGrid>
            </div>
        </section>
    );
};

SkillsSection.craft = { displayName: "Skills", props: defaultProps, related: { settings: createUniversalSettings(propMeta) } };
