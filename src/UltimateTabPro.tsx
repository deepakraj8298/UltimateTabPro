import { ReactElement, createElement, useMemo } from "react";

import { UltimateTabProContainerProps } from "../typings/UltimateTabProProps";
import { TabConfig, TabEvents } from "./types";
import { useTabState } from "./hooks/useTabState";
import { buildTabsFromProps } from "./utils/tabUtils";
import { TabContainer } from "./components/TabContainer";

import "./ui/UltimateTabPro.css";

/**
 * UltimateTabPro — Mendix Pluggable Widget entry point.
 *
 * This is a thin adapter that:
 * 1. Maps Mendix props → internal types
 * 2. Delegates state management to useTabState
 * 3. Delegates rendering to TabContainer
 */
export function UltimateTabPro(props: UltimateTabProContainerProps): ReactElement {
    const { class: className, style, tabType } = props;

    // Derive active tab index from expression (Syncs externally)
    const defaultActiveTabIndex =
        props.defaultActiveTab?.status === "available" ? Number(props.defaultActiveTab.value?.toString() || "0") : 0;

    // --- Map Mendix props to internal config ---

    const config: TabConfig = useMemo(
        () => ({
            tabPosition: props.tabPosition,
            tabStyle: props.tabStyle,
            loadingStrategy: props.loadingStrategy,
            showTabIcons: props.showTabIcons,
            iconPosition: props.iconPosition,
            showChangingSpinner: props.showChangingSpinner,
            enableTabClosing: props.enableTabClosing,
            showLoadedIndicator: props.showLoadedIndicator,
            preloadAdjacentTabs: props.preloadAdjacentTabs,
            maxCachedTabs: props.maxCachedTabs,
            headerScrollMode: props.headerScrollMode,
            contentPadding: {
                top: props.contentPaddingTop ?? 0,
                right: props.contentPaddingRight ?? 0,
                bottom: props.contentPaddingBottom ?? 0,
                left: props.contentPaddingLeft ?? 0
            },
            badgePosition: props.badgePosition,
            badgeVariation: props.badgeVariation
        }),
        [
            props.tabPosition,
            props.tabStyle,
            props.loadingStrategy,
            props.showTabIcons,
            props.iconPosition,
            props.showChangingSpinner,
            props.enableTabClosing,
            props.showLoadedIndicator,
            props.preloadAdjacentTabs,
            props.maxCachedTabs,
            props.headerScrollMode,
            props.contentPaddingTop,
            props.contentPaddingRight,
            props.contentPaddingBottom,
            props.contentPaddingLeft,
            props.badgePosition,
            props.badgeVariation
        ]
    );

    const events: TabEvents = useMemo(
        () => ({
            beforeTabChange: props.beforeTabChange,
            onTabChange: props.onTabChange,
            onTabClose: props.onTabClose,
            tabChangeAllowedExpression: props.tabChangeAllowedExpression
        }),
        [props.beforeTabChange, props.onTabChange, props.onTabClose, props.tabChangeAllowedExpression]
    );

    // --- Build raw tabs from Mendix data ---

    const rawTabs = useMemo(() => buildTabsFromProps(props), [props]);

    // --- State management (includes closed-tab filtering) ---

    const { tabs, activeTabIndex, pendingTabIndex, loadedTabs, isChangingTab, handleTabClick, handleTabClose } =
        useTabState(rawTabs, config, events, defaultActiveTabIndex);

    // --- Render ---

    return (
        <TabContainer
            tabs={tabs}
            config={config}
            activeTabIndex={activeTabIndex}
            pendingTabIndex={pendingTabIndex}
            loadedTabs={loadedTabs}
            isChangingTab={isChangingTab}
            tabType={tabType}
            className={className}
            style={style}
            onTabClick={handleTabClick}
            onTabClose={handleTabClose}
        />
    );
}
