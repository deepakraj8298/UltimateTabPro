import { ReactElement, createElement, useRef, useState, useEffect, useCallback } from "react";
import { TabContainerProps } from "../types";
import { TabHeader } from "./TabHeader";
import { TabPanel } from "./TabPanel";
import { buildRootClasses, shouldRenderTab } from "../utils/tabUtils";

/**
 * Main presentational component — orchestrates tab headers + panels.
 * Receives all data and callbacks as props (no internal state).
 */
export function TabContainer({
    tabs,
    config,
    activeTabIndex,
    pendingTabIndex,
    loadedTabs,
    isChangingTab,
    tabType,
    className,
    style,
    onTabClick,
    onTabClose
}: TabContainerProps): ReactElement {
    const headersRef = useRef<HTMLDivElement>(null);
    const [canScrollLeft, setCanScrollLeft] = useState(false);
    const [canScrollRight, setCanScrollRight] = useState(false);

    const checkScroll = useCallback(() => {
        const el = headersRef.current;
        if (el) {
            // Use a small buffer (1px) to avoid rounding issues
            setCanScrollLeft(el.scrollLeft > 1);
            setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 1);
        }
    }, []);

    useEffect(() => {
        checkScroll();
        const el = headersRef.current;
        if (el) {
            el.addEventListener("scroll", checkScroll);
            window.addEventListener("resize", checkScroll);
            return () => {
                el.removeEventListener("scroll", checkScroll);
                window.removeEventListener("resize", checkScroll);
            };
        }
    }, [checkScroll, tabs]);

    // Re-check scroll when active tab changes (it might have auto-scrolled)
    useEffect(() => {
        const timer = setTimeout(checkScroll, 100);
        return () => clearTimeout(timer);
    }, [activeTabIndex, checkScroll]);

    const handleScroll = (direction: "left" | "right"): void => {
        const el = headersRef.current;
        if (el) {
            const scrollAmount = el.clientWidth * 0.8;
            el.scrollBy({
                left: direction === "left" ? -scrollAmount : scrollAmount,
                behavior: "smooth"
            });
        }
    };

    const rootClasses = buildRootClasses(config.tabPosition, config.tabStyle, className);
    const containerClasses = [rootClasses, `scroll-mode-${config.headerScrollMode}`].join(" ");

    // Empty state
    if (tabs.length === 0) {
        return (
            <div className={`${rootClasses} empty-state`} style={style}>
                <div className="empty-message">
                    {tabType === "static" ? "No static tabs configured" : "No dynamic tabs available"}
                </div>
            </div>
        );
    }

    return (
        <div className={containerClasses} style={style}>
            {/* Tab Headers */}
            <div className="tab-headers-wrapper">
                {config.headerScrollMode === "buttons" && (
                    <button
                        className={`scroll-btn scroll-left ${!canScrollLeft ? "hidden" : ""}`}
                        onClick={() => handleScroll("left")}
                        aria-label="Scroll left"
                    >
                        ‹
                    </button>
                )}

                <div className="tab-headers" role="tablist" ref={headersRef}>
                    {tabs.map((tab, index) => (
                        <TabHeader
                            key={tab.id}
                            tab={tab}
                            index={index}
                            isActive={index === activeTabIndex}
                            isChanging={isChangingTab && index === pendingTabIndex}
                            showIcons={config.showTabIcons}
                            iconPosition={config.iconPosition}
                            showChangingSpinner={config.showChangingSpinner}
                            showCloseButton={config.enableTabClosing && tabs.length > 1}
                            showLoadedIndicator={
                                config.showLoadedIndicator && config.loadingStrategy === "lazy" && loadedTabs.has(index)
                            }
                            badgePosition={config.badgePosition}
                            badgeVariation={config.badgeVariation}
                            onClick={onTabClick}
                            onClose={onTabClose}
                        />
                    ))}
                </div>

                {config.headerScrollMode === "buttons" && (
                    <button
                        className={`scroll-btn scroll-right ${!canScrollRight ? "hidden" : ""}`}
                        onClick={() => handleScroll("right")}
                        aria-label="Scroll right"
                    >
                        ›
                    </button>
                )}
            </div>

            {/* Tab Panels */}
            <div className="tab-content-container">
                {tabs.map((tab, index) => (
                    <TabPanel
                        key={`panel-${tab.id}`}
                        tab={tab}
                        tabIndex={index}
                        isActive={index === activeTabIndex}
                        shouldRender={shouldRenderTab(index, activeTabIndex, loadedTabs, config.loadingStrategy)}
                        isDynamic={tabType === "dynamic"}
                        contentPadding={config.contentPadding}
                    />
                ))}
            </div>

            {/* Loading indicator */}
            {config.loadingStrategy === "lazy" && !loadedTabs.has(activeTabIndex) && (
                <div className="tab-loading">
                    <div className="loading-spinner"></div>
                    <span>Loading tab content...</span>
                </div>
            )}
        </div>
    );
}
