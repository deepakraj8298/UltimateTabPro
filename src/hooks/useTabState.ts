import React, { useState, useEffect, useCallback, useMemo } from "react";
import { TabItem, TabConfig, TabEvents } from "../types";
import { useActions } from "./useActions";

/**
 * Core tab state management hook.
 * Manages: active tab, loaded tabs, closed tabs, tab change orchestration.
 *
 * @param rawTabs - Unfiltered tab list (before closed-tab filtering)
 * @param config  - Tab behavioral configuration
 * @param events  - Mendix action callbacks
 * @param defaultActiveTab - Initial tab index
 */
export function useTabState(
    rawTabs: TabItem[],
    config: TabConfig,
    events: TabEvents,
    defaultActiveTab: number
): {
    tabs: TabItem[];
    activeTabIndex: number;
    pendingTabIndex: number | null;
    loadedTabs: Set<number>;
    isChangingTab: boolean;
    handleTabClick: (newTabIndex: number) => Promise<void>;
    handleTabClose: (e: React.MouseEvent, tabId: string, tabIndex: number) => Promise<void>;
} {
    const initialTab = defaultActiveTab ?? 0;
    const [activeTabIndex, setActiveTabIndex] = useState(initialTab);
    const [lastExternalActiveIndex, setLastExternalActiveIndex] = useState(initialTab);
    const [loadedTabs, setLoadedTabs] = useState(new Set([initialTab]));
    const [isChangingTab, setIsChangingTab] = useState(false);
    const [pendingTabIndex, setPendingTabIndex] = useState<number | null>(null);
    const [closedTabIds, setClosedTabIds] = useState<Set<string>>(new Set());
    const { executeAction } = useActions();

    // Sync internal state with external expression changes
    useEffect(() => {
        if (defaultActiveTab !== lastExternalActiveIndex) {
            setActiveTabIndex(defaultActiveTab);
            setLastExternalActiveIndex(defaultActiveTab);
        }
    }, [defaultActiveTab, lastExternalActiveIndex]);

    // Derive visible tabs by filtering out closed ones
    const tabs = useMemo(() => {
        if (config.enableTabClosing) {
            return rawTabs.filter(tab => !closedTabIds.has(tab.id));
        }
        return rawTabs;
    }, [rawTabs, closedTabIds, config.enableTabClosing]);

    // --- Effects ---

    /**
     * Async Navigation Watcher
     * This effect monitors the validation state and the "beforeTabChange" execution.
     * If a tab change is pending and allowed, it completes the navigation automatically.
     */
    useEffect(() => {
        if (pendingTabIndex === null) {
            return;
        }

        const isExecuting = events.beforeTabChange?.isExecuting ?? false;
        const isAllowed = events.tabChangeAllowedExpression?.value !== false;

        if (isExecuting) {
            setIsChangingTab(true);
        } else {
            if (isAllowed) {
                // Validation passed! Complete the tab change
                setActiveTabIndex(pendingTabIndex);

                // Fire post-change events
                if (events.onTabChange?.canExecute) {
                    executeAction(events.onTabChange);
                }

                setPendingTabIndex(null);
                setIsChangingTab(false);
            } else {
                // Blocked by validation: stop the spinner and CANCEL the pending request.
                // The user must click again after fixing the error.
                setIsChangingTab(false);
                setPendingTabIndex(null);
            }
        }
    }, [
        pendingTabIndex,
        events.beforeTabChange?.isExecuting,
        events.tabChangeAllowedExpression?.value,
        events.onTabChange,
        executeAction
    ]);

    // Eager loading: mark all tabs as loaded
    useEffect(() => {
        if (config.loadingStrategy === "eager") {
            setLoadedTabs(new Set(tabs.map((_, index) => index)));
        }
    }, [config.loadingStrategy, tabs]);

    // Preload adjacent tabs when enabled
    useEffect(() => {
        if (config.preloadAdjacentTabs && config.loadingStrategy === "lazy") {
            setLoadedTabs(prev => {
                const next = new Set(prev);
                if (activeTabIndex > 0) {
                    next.add(activeTabIndex - 1);
                }
                if (activeTabIndex < tabs.length - 1) {
                    next.add(activeTabIndex + 1);
                }
                return next;
            });
        }
    }, [activeTabIndex, config.preloadAdjacentTabs, config.loadingStrategy, tabs.length]);

    // Reset active tab if current index exceeds tab count
    useEffect(() => {
        if (tabs.length > 0 && activeTabIndex >= tabs.length) {
            setActiveTabIndex(0);
        }
    }, [tabs.length, activeTabIndex]);

    // Ensure the active tab is ALWAYS marked as loaded
    useEffect(() => {
        setLoadedTabs(prev => {
            if (prev.has(activeTabIndex)) {
                return prev;
            }

            const next = new Set(prev);
            next.add(activeTabIndex);

            // Evict oldest entries if exceeding cache limit
            if (config.loadingStrategy === "lazy" && config.maxCachedTabs > 0 && next.size > config.maxCachedTabs) {
                const entries = [...next];
                while (next.size > config.maxCachedTabs) {
                    const victim = entries.find(i => i !== activeTabIndex && next.has(i));
                    if (victim !== undefined) {
                        next.delete(victim);
                        entries.splice(entries.indexOf(victim), 1);
                    } else {
                        break;
                    }
                }
            }
            return next;
        });
    }, [activeTabIndex, config.loadingStrategy, config.maxCachedTabs]);

    // --- Handlers ---

    /** Orchestrates: start change process → wait for validation via useEffect */
    const handleTabClick = useCallback(
        async (newTabIndex: number) => {
            if (newTabIndex === activeTabIndex) {
                return;
            }

            setIsChangingTab(true);
            setPendingTabIndex(newTabIndex);

            // Step 1: Fire beforeTabChange action immediately
            if (events.beforeTabChange?.canExecute) {
                await executeAction(events.beforeTabChange);
            }
        },
        [activeTabIndex, events.beforeTabChange, executeAction]
    );

    /** Close a tab and adjust active index accordingly */
    const handleTabClose = useCallback(
        async (e: React.MouseEvent, tabId: string, tabIndex: number) => {
            e.stopPropagation();

            setClosedTabIds(prev => new Set([...prev, tabId]));

            try {
                // Find the closed tab to check for a per-tab action (dynamic tabs)
                const closedTab = rawTabs.find(t => t.id === tabId);
                if (closedTab?.onCloseAction?.canExecute) {
                    await executeAction(closedTab.onCloseAction);
                }

                // Execute generic/static tab close action if defined
                if (events.onTabClose?.canExecute) {
                    await executeAction(events.onTabClose);
                }
            } catch (error) {
                console.error("Error executing tab close action:", error);
            }

            if (tabIndex === activeTabIndex) {
                setActiveTabIndex(tabIndex > 0 ? tabIndex - 1 : 0);
            } else if (tabIndex < activeTabIndex) {
                setActiveTabIndex(prev => prev - 1);
            }
        },
        [activeTabIndex, rawTabs, events.onTabClose, executeAction]
    );

    return {
        tabs,
        activeTabIndex,
        pendingTabIndex,
        loadedTabs,
        isChangingTab,
        handleTabClick,
        handleTabClose
    };
}
