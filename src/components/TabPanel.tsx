import { ReactElement, createElement } from "react";
import { TabPanelProps } from "../types";

/**
 * Tab content panel.
 * Handles both static (direct ReactNode) and dynamic (datasource renderer) content.
 */
export function TabPanel({
    tab,
    tabIndex,
    isActive,
    shouldRender,
    isDynamic,
    contentPadding
}: TabPanelProps): ReactElement {
    return (
        <div
            id={`tabpanel-${tab.id}`}
            className={`tab-panel ${isActive ? "active" : ""}`}
            role="tabpanel"
            aria-labelledby={`tab-${tab.id}`}
            hidden={!isActive}
        >
            {shouldRender && (
                <TabContent
                    tab={tab}
                    tabIndex={tabIndex}
                    isActive={isActive}
                    isDynamic={isDynamic}
                    contentPadding={contentPadding}
                />
            )}
        </div>
    );
}

/** Inner content renderer — separated for clarity */
function TabContent({
    tab,
    tabIndex,
    isActive,
    contentPadding
}: {
    tab: TabPanelProps["tab"];
    tabIndex: number;
    isActive: boolean;
    isDynamic: boolean;
    contentPadding: TabPanelProps["contentPadding"];
}): ReactElement {
    const contentClass = `tab-content ${isActive ? "active" : "hidden"}`;

    const paddingStyle = {
        paddingTop: `${contentPadding.top}px`,
        paddingRight: `${contentPadding.right}px`,
        paddingBottom: `${contentPadding.bottom}px`,
        paddingLeft: `${contentPadding.left}px`
    };

    // Both static and dynamic tabs now provide ReactNode content directly.
    // For dynamic tabs, content is resolved per-item via ListWidgetValue.get(item)
    // in buildTabsFromProps, so widgets inside have full access to the tab entity's
    // attributes and associations.
    return (
        <div className={contentClass} data-tab-index={tabIndex} style={paddingStyle}>
            {tab.content || <EmptyContent />}
        </div>
    );
}

/** Placeholder shown when no content is configured */
function EmptyContent(): ReactElement {
    return <div className="tab-content-empty">No content configured for this tab</div>;
}
