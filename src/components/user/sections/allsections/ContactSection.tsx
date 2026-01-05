"use client";

import React, { useCallback } from "react";
import { useNode, Element } from "@craftjs/core";
import { Container } from "../../Container";
import { Heading } from "../../Heading";
import { Text } from "../../Text";
import { Button } from "../../Button";
import { Icon } from "../../Icon";
import { Input } from "../../Input";
import { Spacer } from "../../Spacer";
import { createUniversalSettings, commonPropMeta, PropMetaMap, PROP_GROUPS } from "../../../editor/settings";
import { useAnimation, UseAnimationProps } from "../../../../hooks/useAnimation";

interface ContactSectionProps {
    backgroundColor?: string;
    paddingTop?: number;
    paddingBottom?: number;
    containerWidth?: number;
    accentColor?: string;
    title?: string;
    subtitle?: string;
    officeTitle?: string;
    address?: string;
    emailTitle?: string;
    email?: string;
    phoneTitle?: string;
    phone?: string;
    formTitle?: string;
    nameLabel?: string;
    emailLabel?: string;
    messageLabel?: string;
    buttonText?: string;
}

interface FullContactSectionProps extends ContactSectionProps, UseAnimationProps { }

const propMeta: PropMetaMap = {
    backgroundColor: { type: 'color', label: 'Background Color', group: PROP_GROUPS.COLORS },
    paddingTop: { type: 'range', label: 'Padding Top', group: PROP_GROUPS.LAYOUT, min: 0, max: 200, step: 4 },
    paddingBottom: { type: 'range', label: 'Padding Bottom', group: PROP_GROUPS.LAYOUT, min: 0, max: 200, step: 4 },
    containerWidth: { type: 'range', label: 'Container Width', group: PROP_GROUPS.LAYOUT, min: 800, max: 1600, step: 10 },
    accentColor: { type: 'color', label: 'Accent Color', group: PROP_GROUPS.COLORS },
    title: { type: 'text', label: 'Section Title', group: PROP_GROUPS.CONTENT },
    subtitle: { type: 'text', label: 'Subtitle', group: PROP_GROUPS.CONTENT },
    officeTitle: { type: 'text', label: 'Office Label', group: PROP_GROUPS.CONTENT },
    address: { type: 'text', label: 'Address', group: PROP_GROUPS.CONTENT },
    emailTitle: { type: 'text', label: 'Email Label', group: PROP_GROUPS.CONTENT },
    email: { type: 'text', label: 'Email Address', group: PROP_GROUPS.CONTENT },
    phoneTitle: { type: 'text', label: 'Phone Label', group: PROP_GROUPS.CONTENT },
    phone: { type: 'text', label: 'Phone Number', group: PROP_GROUPS.CONTENT },
    formTitle: { type: 'text', label: 'Form Title', group: PROP_GROUPS.CONTENT },
    nameLabel: { type: 'text', label: 'Name Label', group: PROP_GROUPS.CONTENT },
    emailLabel: { type: 'text', label: 'Email Label', group: PROP_GROUPS.CONTENT },
    messageLabel: { type: 'text', label: 'Message Label', group: PROP_GROUPS.CONTENT },
    buttonText: { type: 'text', label: 'Button Text', group: PROP_GROUPS.CONTENT },
    ...commonPropMeta.animationProps,
};

const defaultProps = {
    backgroundColor: "var(--section-bg-alt)",
    paddingTop: 80,
    paddingBottom: 80,
    containerWidth: 1152,
    accentColor: "#7c3aed",
    title: "Get in Touch",
    subtitle: "Have a question or project in mind? We'd love to hear from you.",
    officeTitle: "Our Office",
    address: "123 Innovation Way, San Francisco, CA 94105",
    emailTitle: "Email Us",
    email: "hello@pagecraft.io",
    phoneTitle: "Call Us",
    phone: "+1 (555) 000-0000",
    formTitle: "Send us a message",
    nameLabel: "Full Name",
    emailLabel: "Email Address",
    messageLabel: "Message",
    buttonText: "Send Message",
};

export const ContactSection = ({ ...animationProps }: Partial<FullContactSectionProps>) => {
    const {
        id: sectionId,
        connectors: { connect, drag },
        backgroundColor, paddingTop, paddingBottom, containerWidth, accentColor,
        title, subtitle, officeTitle, address, emailTitle, email, phoneTitle, phone,
        formTitle, nameLabel, emailLabel, messageLabel, buttonText
    } = useNode((node) => ({
        backgroundColor: node.data.props.backgroundColor ?? defaultProps.backgroundColor,
        paddingTop: node.data.props.paddingTop ?? defaultProps.paddingTop,
        paddingBottom: node.data.props.paddingBottom ?? defaultProps.paddingBottom,
        containerWidth: node.data.props.containerWidth ?? defaultProps.containerWidth,
        accentColor: node.data.props.accentColor ?? defaultProps.accentColor,
        title: node.data.props.title ?? defaultProps.title,
        subtitle: node.data.props.subtitle ?? defaultProps.subtitle,
        officeTitle: node.data.props.officeTitle ?? defaultProps.officeTitle,
        address: node.data.props.address ?? defaultProps.address,
        emailTitle: node.data.props.emailTitle ?? defaultProps.emailTitle,
        email: node.data.props.email ?? defaultProps.email,
        phoneTitle: node.data.props.phoneTitle ?? defaultProps.phoneTitle,
        phone: node.data.props.phone ?? defaultProps.phone,
        formTitle: node.data.props.formTitle ?? defaultProps.formTitle,
        nameLabel: node.data.props.nameLabel ?? defaultProps.nameLabel,
        emailLabel: node.data.props.emailLabel ?? defaultProps.emailLabel,
        messageLabel: node.data.props.messageLabel ?? defaultProps.messageLabel,
        buttonText: node.data.props.buttonText ?? defaultProps.buttonText,
    }));

    const { elementRef, animationStyles, animationClassName } = useAnimation(animationProps);
    const nodeRef = useCallback((node: HTMLElement | null) => { if (node) connect(drag(node)); }, [connect, drag]);

    return (
        <section
            ref={(node) => { nodeRef(node); elementRef.current = node; }}
            className={animationClassName}
            style={{ backgroundColor, paddingTop: `${paddingTop}px`, paddingBottom: `${paddingBottom}px`, paddingLeft: '2rem', paddingRight: '2rem', ...animationStyles }}
        >
            <div style={{ maxWidth: `${containerWidth}px` }} className="mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                    {/* Left Column - Contact Info */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                            <h2 style={{ fontSize: '32px', fontWeight: 'bold', color: 'var(--section-text)' }}>{title}</h2>
                            <p style={{ fontSize: '18px', color: 'var(--section-text-muted)' }}>{subtitle}</p>
                        </div>

                        {/* Contact details */}
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                            <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
                                <Icon name="MapPin" size={24} color={accentColor} />
                                <div>
                                    <div style={{ fontSize: '16px', fontWeight: '600', color: 'var(--section-text)' }}>{officeTitle}</div>
                                    <div style={{ fontSize: '14px', color: 'var(--section-text-muted)' }}>{address}</div>
                                </div>
                            </div>

                            <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
                                <Icon name="Mail" size={24} color={accentColor} />
                                <div>
                                    <div style={{ fontSize: '16px', fontWeight: '600', color: 'var(--section-text)' }}>{emailTitle}</div>
                                    <div style={{ fontSize: '14px', color: 'var(--section-text-muted)' }}>{email}</div>
                                </div>
                            </div>

                            <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
                                <Icon name="Phone" size={24} color={accentColor} />
                                <div>
                                    <div style={{ fontSize: '16px', fontWeight: '600', color: 'var(--section-text)' }}>{phoneTitle}</div>
                                    <div style={{ fontSize: '14px', color: 'var(--section-text-muted)' }}>{phone}</div>
                                </div>
                            </div>
                        </div>

                        {/* Extra Canvas Area for more elements */}
                        <Element id={`contact-extra-${sectionId}`} is={Container} backgroundColor="transparent" padding={0} canvas />
                    </div>

                    {/* Right Column - Contact Form */}
                    <div
                        style={{
                            backgroundColor: 'var(--section-card-bg)',
                            padding: '40px',
                            borderRadius: '24px',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '16px'
                        }}
                    >
                        <div style={{ fontSize: '20px', fontWeight: '700', color: 'var(--section-text)' }}>{formTitle}</div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                            <div style={{ fontSize: '14px', fontWeight: '500', color: 'var(--section-text-muted)' }}>{nameLabel}</div>
                            <Input placeholder="John Doe" fullWidth={true} />
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                            <div style={{ fontSize: '14px', fontWeight: '500', color: 'var(--section-text-muted)' }}>{emailLabel}</div>
                            <Input placeholder="john@example.com" fullWidth={true} />
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                            <div style={{ fontSize: '14px', fontWeight: '500', color: 'var(--section-text-muted)' }}>{messageLabel}</div>
                            <Input placeholder="Write your message here..." fullWidth={true} />
                        </div>

                        <div style={{ height: '8px' }} />
                        <Button text={buttonText} variant="solid" fullWidth={true} />

                        {/* Extra Form Canvas Area */}
                        <Element id={`form-extra-${sectionId}`} is={Container} backgroundColor="transparent" padding={0} canvas />
                    </div>
                </div>
            </div>
        </section>
    );
};

ContactSection.craft = {
    displayName: "Contact Section",
    props: defaultProps,
    related: { settings: createUniversalSettings(propMeta) },
};
