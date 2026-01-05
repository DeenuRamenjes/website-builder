"use client";

import React, { useCallback } from "react";
import { useNode, Element } from "@craftjs/core";
import { Container } from "../../Container";
import { Heading } from "../../Heading";
import { Text } from "../../Text";
import { Spacer } from "../../Spacer";
import { DynamicCard, DynamicItemsGrid } from "../../DynamicCard";
import {
    createUniversalSettings,
    commonPropMeta,
    PropMetaMap,
    PROP_GROUPS,
    commonCardStyleMeta,
    defaultCardStyleProps,
} from "../../../editor/settings";
import { useAnimation, UseAnimationProps } from "../../../../hooks/useAnimation";

interface FAQItem {
    question: string;
    answer: string;
}

interface FAQSectionProps {
    backgroundColor?: string;
    paddingTop?: number;
    paddingBottom?: number;
    containerWidth?: number;
    // Card styling (from common)
    cardBgColor?: string;
    cardPadding?: number;
    cardBorderRadius?: number;
    cardBorder?: string;
    cardShadow?: string;
    cardGap?: number;
    // Text styling
    accentColor?: string;
    questionColor?: string;
    questionSize?: number;
    answerColor?: string;
    answerSize?: number;
    faqs?: FAQItem[];
}

interface FullFAQSectionProps extends FAQSectionProps, UseAnimationProps { }

const propMeta: PropMetaMap = {
    backgroundColor: {
        type: 'color',
        label: 'Background Color',
        group: PROP_GROUPS.COLORS,
    },
    paddingTop: {
        type: 'range',
        label: 'Padding Top',
        group: PROP_GROUPS.LAYOUT,
        min: 0,
        max: 200,
        step: 4,
    },
    paddingBottom: {
        type: 'range',
        label: 'Padding Bottom',
        group: PROP_GROUPS.LAYOUT,
        min: 0,
        max: 200,
        step: 4,
    },
    containerWidth: {
        type: 'range',
        label: 'Container Width',
        group: PROP_GROUPS.LAYOUT,
        min: 400,
        max: 1200,
        step: 10,
    },
    // Use common card styling meta
    ...commonCardStyleMeta,
    accentColor: {
        type: 'color',
        label: 'Accent Color',
        group: PROP_GROUPS.COLORS,
    },
    questionColor: {
        type: 'color',
        label: 'Question Color',
        group: PROP_GROUPS.TYPOGRAPHY,
    },
    questionSize: {
        type: 'range',
        label: 'Question Size',
        group: PROP_GROUPS.TYPOGRAPHY,
        min: 14,
        max: 28,
        step: 1,
    },
    answerColor: {
        type: 'color',
        label: 'Answer Color',
        group: PROP_GROUPS.TYPOGRAPHY,
    },
    answerSize: {
        type: 'range',
        label: 'Answer Size',
        group: PROP_GROUPS.TYPOGRAPHY,
        min: 12,
        max: 20,
        step: 1,
    },
    faqs: {
        type: 'array',
        label: 'FAQ Items',
        group: PROP_GROUPS.ITEMS,
        arrayItemSchema: {
            question: { type: 'text', label: 'Question' },
            answer: { type: 'textarea', label: 'Answer' },
        }
    },
    ...commonPropMeta.animationProps,
};

// Default props
const defaultProps = {
    backgroundColor: "var(--section-bg)",
    paddingTop: 80,
    paddingBottom: 80,
    containerWidth: 768,
    ...defaultCardStyleProps,
    cardPadding: 24,
    cardBorderRadius: 12,
    accentColor: "#7c3aed",
    questionColor: "var(--section-text)",
    questionSize: 18,
    answerColor: "var(--section-text-muted)",
    answerSize: 15,
    faqs: [
        {
            question: "How does PageCraft work?",
            answer: "PageCraft is a drag-and-drop website builder that allows you to create professional websites without writing a single line of code."
        },
        {
            question: "Is it mobile responsive?",
            answer: "Yes! All sections and components are built to be fully responsive."
        },
        {
            question: "Can I export my website?",
            answer: "Absolutely. You can save your design and export it as clean, production-ready code."
        },
        {
            question: "Do you offer custom themes?",
            answer: "We provide built-in light and dark themes, and you can further customize every color and style."
        }
    ],
};

export const FAQSection = ({
    ...animationProps
}: Partial<FullFAQSectionProps>) => {
    // Subscribe to ALL props via useNode to ensure re-renders when setProp is called
    const {
        connectors: { connect, drag },
        backgroundColor,
        paddingTop,
        paddingBottom,
        containerWidth,
        cardBgColor,
        cardPadding,
        cardBorderRadius,
        cardBorder,
        cardShadow,
        cardGap,
        accentColor,
        questionColor,
        questionSize,
        answerColor,
        answerSize,
        faqs,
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
        questionColor: node.data.props.questionColor ?? defaultProps.questionColor,
        questionSize: node.data.props.questionSize ?? defaultProps.questionSize,
        answerColor: node.data.props.answerColor ?? defaultProps.answerColor,
        answerSize: node.data.props.answerSize ?? defaultProps.answerSize,
        faqs: node.data.props.faqs ?? defaultProps.faqs,
    }));

    const { elementRef, animationStyles, animationClassName } = useAnimation(animationProps);

    const nodeRef = useCallback(
        (node: HTMLElement | null) => {
            if (node) connect(drag(node));
        },
        [connect, drag]
    );

    // Handle clicking on an FAQ card
    const handleCardClick = (e: React.MouseEvent, index: number) => {
        e.stopPropagation();
        setProp((props: Record<string, unknown>) => {
            props.selectedItemIndex = index;
        });
    };

    return (
        <section
            ref={(node) => {
                nodeRef(node);
                elementRef.current = node;
            }}
            className={animationClassName}
            style={{
                backgroundColor,
                paddingTop: `${paddingTop}px`,
                paddingBottom: `${paddingBottom}px`,
                paddingLeft: '32px',
                paddingRight: '32px',
                ...animationStyles
            }}
        >
            <div style={{ maxWidth: `${containerWidth}px` }} className="mx-auto">
                <Element
                    is={Container}
                    id="faq-header"
                    backgroundColor="transparent"
                    padding={0}
                    flexDirection="column"
                    alignItems="center"
                    gap={12}
                    canvas
                >
                    <Element is={Heading} id="faq-title" text="Frequently Asked Questions" level={2} textAlign="center" color="var(--section-text)" />
                    <Element is={Text} id="faq-subtitle" text="Everything you need to know about our services" fontSize={18} textAlign="center" color="var(--section-text-muted)" />
                </Element>

                <Element is={Spacer} id="faq-spacer" height={48} />

                {/* Using DynamicItemsGrid instead of Element canvas */}
                <DynamicItemsGrid gap={cardGap}>
                    {faqs.map((faq: FAQItem, index: number) => (
                        <DynamicCard
                            key={index}
                            index={index}
                            onClick={handleCardClick}
                            backgroundColor={cardBgColor}
                            padding={cardPadding}
                            borderRadius={cardBorderRadius}
                            border={cardBorder}
                            boxShadow={cardShadow}
                            gap={12}
                        >
                            {/* Question */}
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <p style={{
                                    fontSize: `${questionSize}px`,
                                    fontWeight: 600,
                                    color: questionColor,
                                    margin: 0
                                }}>
                                    {faq.question}
                                </p>
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={accentColor} strokeWidth="2">
                                    <polyline points="6 9 12 15 18 9" />
                                </svg>
                            </div>
                            {/* Answer */}
                            <p style={{
                                fontSize: `${answerSize}px`,
                                color: answerColor,
                                margin: 0,
                                lineHeight: 1.6
                            }}>
                                {faq.answer}
                            </p>
                        </DynamicCard>
                    ))}
                </DynamicItemsGrid>
            </div>
        </section>
    );
};

FAQSection.craft = {
    displayName: "FAQ Section",
    props: defaultProps,
    related: {
        settings: createUniversalSettings(propMeta),
    },
};
