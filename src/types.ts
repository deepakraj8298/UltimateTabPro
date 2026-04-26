import React, { CSSProperties, ReactNode } from "react";

/** A single processed tab item */
export interface TabItem {
    id: string;
    name: string;
    visible: boolean;
    enabled: boolean;
    content: ReactNode | any;
    icon?: string;
    badge?: string;
    index: number;
    item?: any; // Mendix datasource list item (dynamic tabs only)
    onCloseAction?: MendixAction; // Action to run when tab is closed
}

/** Tab positioning */
export type TabPosition = "top" | "bottom" | "left" | "right";

/** Tab visual style */
export type TabStyle =
    | "default"
    | "pills"
    | "underline"
    | "boxed"
    | "minimal"
    | "material"
    | "glass"
    | "segmented"
    | "floating"
    | "bottom_nav"
    | "modern_navbar"
    | "capsule";

/** Loading strategy for tab content */
export type LoadingStrategy = "lazy" | "eager";

/** Header scroll behavior */
export type HeaderScrollMode = "none" | "scrollbar" | "buttons";

/** Behavioral and visual configuration */
export interface TabConfig {
    tabPosition: TabPosition;
    tabStyle: TabStyle;
    loadingStrategy: LoadingStrategy;
    showTabIcons: boolean;
    iconPosition: "left" | "right";
    showChangingSpinner: boolean;
    enableTabClosing: boolean;
    showLoadedIndicator: boolean;
    preloadAdjacentTabs: boolean;
    maxCachedTabs: number;
    headerScrollMode: HeaderScrollMode;
    badgePosition: "left" | "right";
    badgeVariation: "primary" | "secondary" | "success" | "danger" | "warning" | "info" | "light" | "dark";
    contentPadding: {
        top: number;
        right: number;
        bottom: number;
        left: number;
    };
}

/** Mendix action interface (subset of ActionValue) */
export interface MendixAction {
    canExecute: boolean;
    isExecuting: boolean;
    execute: () => void;
}

/** Event callbacks for tab lifecycle */
export interface TabEvents {
    beforeTabChange?: MendixAction;
    onTabChange?: MendixAction;
    onTabClose?: MendixAction;
    tabChangeAllowedExpression?: any; // DynamicValue<boolean>
}

/** Props for the main TabContainer presentation component */
export interface TabContainerProps {
    tabs: TabItem[];
    config: TabConfig;
    activeTabIndex: number;
    pendingTabIndex: number | null;
    loadedTabs: Set<number>;
    isChangingTab: boolean;
    tabType: "static" | "dynamic";
    className: string;
    style?: CSSProperties;
    onTabClick: (index: number) => void;
    onTabClose: (e: React.MouseEvent, tabId: string, tabIndex: number) => void;
}

/** Props for a single tab header button */
export interface TabHeaderProps {
    tab: TabItem;
    index: number;
    isActive: boolean;
    isChanging: boolean;
    showIcons: boolean;
    iconPosition: "left" | "right";
    showChangingSpinner: boolean;
    showCloseButton: boolean;
    showLoadedIndicator: boolean;
    badgePosition: "left" | "right";
    badgeVariation: string;
    onClick: (index: number) => void;
    onClose: (e: React.MouseEvent, tabId: string, tabIndex: number) => void;
}

/** Props for a single tab content panel */
export interface TabPanelProps {
    tab: TabItem;
    tabIndex: number;
    isActive: boolean;
    shouldRender: boolean;
    isDynamic: boolean;
    contentPadding: {
        top: number;
        right: number;
        bottom: number;
        left: number;
    };
}
