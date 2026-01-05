"use client";

import React, { useCallback, useEffect } from "react";
import { useNode, Element } from "@craftjs/core";
import { Container } from "../../Container";
import { Text } from "../../Text";
import { Spacer } from "../../Spacer";
import { createUniversalSettings, commonPropMeta, PropMetaMap, PROP_GROUPS } from "../../../editor/settings";
import { useAnimation, UseAnimationProps } from "../../../../hooks/useAnimation";

// Generate unique ID for new items
const generateId = () => Math.random().toString(36).substring(2, 10);

interface ClientItem {
    id: string;
    name: string;
}

interface ClientsSectionProps {
    backgroundColor?: string;
    paddingTop?: number;
    paddingBottom?: number;
    containerWidth?: number;
    clientGap?: number;
    clientColor?: string;
    clientSize?: number;
    clients?: ClientItem[];
}

interface FullClientsSectionProps extends ClientsSectionProps, UseAnimationProps { }

/**
 * Internal component for rendering each client
 */
export const ClientCardItem = ({ name, clientColor, clientSize, clientId }: any) => {
    const { connectors: { connect, drag } } = useNode();
    return (
        <div
            ref={(ref) => { if (ref) connect(drag(ref)); }}
            style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                padding: '8px'
            }}
        >
            <div style={{ color: clientColor, fontSize: `${clientSize}px`, fontWeight: 'bold' }}>{name}</div>
            <Element id={`client-canvas-${clientId}`} is={Container} backgroundColor="transparent" padding={0} canvas />
        </div>
    );
};

ClientCardItem.craft = {
    displayName: "ClientCardItem",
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
    clientGap: { type: 'range', label: 'Client Gap', group: PROP_GROUPS.LAYOUT, min: 16, max: 96, step: 8 },
    clientColor: { type: 'color', label: 'Client Name Color', group: PROP_GROUPS.TYPOGRAPHY },
    clientSize: { type: 'range', label: 'Client Name Size', group: PROP_GROUPS.TYPOGRAPHY, min: 16, max: 36, step: 2 },
    clients: {
        type: 'array', label: 'Client List', group: PROP_GROUPS.ITEMS,
        arrayItemSchema: {
            id: { type: 'hidden', label: 'ID' },
            name: { type: 'text', label: 'Client Name' }
        },
        onAddItem: (item: Partial<ClientItem>) => ({ ...item, id: generateId() }),
    },
    ...commonPropMeta.animationProps,
};

const defaultProps = {
    backgroundColor: "var(--section-bg-alt)",
    paddingTop: 64,
    paddingBottom: 64,
    containerWidth: 1152,
    clientGap: 48,
    clientColor: "var(--section-text)",
    clientSize: 24,
    clients: [
        { id: "cl-1", name: "Google" }, { id: "cl-2", name: "Microsoft" }, { id: "cl-3", name: "Apple" },
        { id: "cl-4", name: "Amazon" }, { id: "cl-5", name: "Meta" }, { id: "cl-6", name: "Netflix" }
    ],
};

export const ClientsSection = ({ ...animationProps }: Partial<FullClientsSectionProps>) => {
    const {
        id: sectionId,
        connectors: { connect, drag },
        backgroundColor, paddingTop, paddingBottom, containerWidth, clientGap, clientColor, clientSize, clients,
        actions: { setProp },
    } = useNode((node) => ({
        backgroundColor: node.data.props.backgroundColor ?? defaultProps.backgroundColor,
        paddingTop: node.data.props.paddingTop ?? defaultProps.paddingTop,
        paddingBottom: node.data.props.paddingBottom ?? defaultProps.paddingBottom,
        containerWidth: node.data.props.containerWidth ?? defaultProps.containerWidth,
        clientGap: node.data.props.clientGap ?? defaultProps.clientGap,
        clientColor: node.data.props.clientColor ?? defaultProps.clientColor,
        clientSize: node.data.props.clientSize ?? defaultProps.clientSize,
        clients: node.data.props.clients ?? defaultProps.clients,
    }));

    const { elementRef, animationStyles, animationClassName } = useAnimation(animationProps);
    const nodeRef = useCallback((node: HTMLElement | null) => { if (node) connect(drag(node)); }, [connect, drag]);

    // Ensure all clients have IDs
    useEffect(() => {
        const needsIds = clients.some((c: ClientItem) => !c.id);
        if (needsIds) {
            setProp((props: Record<string, unknown>) => {
                props.clients = (props.clients as ClientItem[]).map(c => c.id ? c : { ...c, id: generateId() });
            });
        }
    }, [clients, setProp]);

    return (
        <section ref={(node) => { nodeRef(node); elementRef.current = node; }} className={animationClassName}
            style={{ backgroundColor, paddingTop: `${paddingTop}px`, paddingBottom: `${paddingBottom}px`, paddingLeft: '32px', paddingRight: '32px', ...animationStyles }}>
            <div style={{ maxWidth: `${containerWidth}px` }} className="mx-auto">
                <Element is={Container} id={`clients-header-${sectionId}`} backgroundColor="transparent" padding={0} flexDirection="column" alignItems="center" canvas>
                    <Element is={Text} id={`clients-label-${sectionId}`} text="TRUSTED BY LEADING COMPANIES" color="var(--section-text-muted)" fontSize={12} fontWeight="bold" textAlign="center" />
                </Element>

                <Element is={Spacer} id={`clients-spacer-${sectionId}`} height={32} />

                <div
                    style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        gap: `${clientGap}px`,
                        justifyContent: 'center',
                        alignItems: 'center'
                    }}
                >
                    {clients.map((client: ClientItem) => (
                        <Element
                            key={client.id}
                            id={`client-card-${client.id}`}
                            is={ClientCardItem}
                            name={client.name}
                            clientColor={clientColor}
                            clientSize={clientSize}
                            clientId={client.id}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

ClientsSection.craft = { displayName: "Clients", props: defaultProps, related: { settings: createUniversalSettings(propMeta) } };
