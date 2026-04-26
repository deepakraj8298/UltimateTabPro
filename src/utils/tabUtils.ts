import { UltimateTabProContainerProps } from "../../typings/UltimateTabProProps";
import { TabItem, TabPosition, TabStyle, LoadingStrategy } from "../types";

/**
 * Build the tab list from Mendix widget props.
 * Handles both static and dynamic tab sources.
 * Does NOT filter by closed state — that's managed by useTabState.
 */
export function buildTabsFromProps(props: UltimateTabProContainerProps): TabItem[] {
    const {
        tabType,
        staticTabs,
        dynamicTabsSource,
        tabNameAttribute,
        tabVisibilityAttribute,
        dynamicTabContent,
        showTabIcons,
        tabIconAttribute,
        tabEnabledAttribute,
        onDynamicTabClose
    } = props;

    if (tabType === "static" && staticTabs) {
        return staticTabs
            .map((tab, index) => ({
                id: tab.tabId || `static-${index}`,
                name: tab.tabName?.value || `Tab ${index + 1}`,
                visible: tab.tabVisibility?.value !== false,
                enabled: tab.tabEnabled?.value !== false,
                content: tab.tabContent,
                icon: showTabIcons ? tab.tabIcon : undefined,
                badge: tab.tabBadge?.value,
                index
            }))
            .filter(tab => tab.visible);
    }

    if (tabType === "dynamic" && dynamicTabsSource?.items) {
        const { tabSortAttribute } = props;
        const tabs = dynamicTabsSource.items
            .map((item, index) => {
                const sortAttr = tabSortAttribute?.get(item);
                const sortAttrValue = sortAttr?.value;

                // Robust conversion for Big objects and handling of loading/null states
                let sortValue: number = index;
                if (sortAttr?.status === "available" && sortAttrValue !== undefined && sortAttrValue !== null) {
                    const numericValue = Number(sortAttrValue.toString());
                    if (!isNaN(numericValue)) {
                        sortValue = numericValue;
                    }
                }

                return {
                    id: item.id,
                    name: tabNameAttribute?.get(item)?.value || `Dynamic Tab ${index + 1}`,
                    visible: tabVisibilityAttribute?.get(item)?.value !== false,
                    enabled: tabEnabledAttribute ? tabEnabledAttribute.get(item)?.value !== false : true,
                    content: dynamicTabContent?.get(item),
                    icon: showTabIcons && tabIconAttribute ? tabIconAttribute.get(item)?.value : undefined,
                    badge: props.tabBadgeAttribute?.get(item)?.value?.toString(),
                    sortValue,
                    index,
                    item,
                    onCloseAction: onDynamicTabClose?.get(item)
                };
            })
            .filter(tab => tab.visible);

        // Sort if sort attribute is provided in the configuration
        if (tabSortAttribute) {
            tabs.sort((a, b) => a.sortValue - b.sortValue);
            // Re-assign indices after sort to maintain correct selection logic
            return tabs.map((tab, i) => ({ ...tab, index: i }));
        }

        return tabs;
    }

    return [];
}

/** Build root CSS class string from position, style, and user class */
export function buildRootClasses(tabPosition: TabPosition, tabStyle: TabStyle, className: string): string {
    return [
        "widget-dynamic-tab",
        `tab-position-${tabPosition || "top"}`,
        `tab-style-${tabStyle || "default"}`,
        className
    ]
        .filter(Boolean)
        .join(" ");
}

/** Build tab header button CSS class string */
export function buildTabHeaderClass(isActive: boolean, isChanging: boolean, isDisabled: boolean): string {
    return ["tab-header", isActive ? "active" : "", isChanging ? "changing" : "", isDisabled ? "disabled" : ""]
        .filter(Boolean)
        .join(" ");
}

/** Determine if a tab's content should be rendered based on loading strategy */
export function shouldRenderTab(
    tabIndex: number,
    activeTabIndex: number,
    loadedTabs: Set<number>,
    loadingStrategy: LoadingStrategy
): boolean {
    return loadingStrategy === "eager" || loadedTabs.has(tabIndex) || activeTabIndex === tabIndex;
}
