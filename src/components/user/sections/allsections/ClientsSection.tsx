"use client";

import React, { useCallback } from "react";
import { useNode, Element } from "@craftjs/core";
import { Container } from "../../Container";
import { Text } from "../../Text";
import { Spacer } from "../../Spacer";
import { createUniversalSettings, PropMetaMap, PROP_GROUPS } from "../../../editor/settings";

interface ClientsSectionProps {
    backgroundColor?: string;
}

const propMeta: PropMetaMap = {
    backgroundColor: { type: 'color', label: 'Background Color', group: PROP_GROUPS.COLORS },
};

export const ClientsSection = ({
    backgroundColor = "var(--section-bg-alt)",
}: ClientsSectionProps) => {
    const { connectors: { connect, drag } } = useNode();

    const ref = useCallback(
        (node: HTMLElement | null) => {
            if (node) connect(drag(node));
        },
        [connect, drag]
    );

    return (
        <section ref={ref} className="py-16 px-8" style={{ backgroundColor }}>
            <div className="max-w-6xl mx-auto">
                <Element
                    is={Container}
                    id="clients-header"
                    backgroundColor="transparent"
                    padding={0}
                    flexDirection="column"
                    alignItems="center"
                    canvas
                >
                    <Element is={Text} id="clients-label" text="TRUSTED BY LEADING COMPANIES" color="var(--section-text-muted)" fontSize={12} fontWeight="bold" textAlign="center" />
                </Element>

                <Element is={Spacer} id="clients-spacer" height={32} />

                <Element
                    is={Container}
                    id="clients-logos"
                    backgroundColor="transparent"
                    padding={0}
                    flexDirection="row"
                    justifyContent="center"
                    alignItems="center"
                    gap={48}
                    canvas
                >
                    <Element is={Text} id="client-1" text="Google" fontSize={24} fontWeight="bold" color="var(--section-text)" />
                    <Element is={Text} id="client-2" text="Microsoft" fontSize={24} fontWeight="bold" color="var(--section-text)" />
                    <Element is={Text} id="client-3" text="Apple" fontSize={24} fontWeight="bold" color="var(--section-text)" />
                    <Element is={Text} id="client-4" text="Amazon" fontSize={24} fontWeight="bold" color="var(--section-text)" />
                    <Element is={Text} id="client-5" text="Meta" fontSize={24} fontWeight="bold" color="var(--section-text)" />
                    <Element is={Text} id="client-6" text="Netflix" fontSize={24} fontWeight="bold" color="var(--section-text)" />
                </Element>
            </div>
        </section>
    );
};

ClientsSection.craft = {
    displayName: "Clients",
    props: {
        backgroundColor: "var(--section-bg-alt)",
    },
    related: {
        settings: createUniversalSettings(propMeta),
    },
};
