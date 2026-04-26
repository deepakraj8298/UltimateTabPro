import { UltimateTabProPreviewProps } from "../typings/UltimateTabProProps";

export type Platform = "web" | "desktop";
export type Properties = PropertyGroup[];

type PropertyGroup = {
    caption: string;
    propertyGroups?: PropertyGroup[];
    properties?: Property[];
};

type Property = {
    key: string;
    caption: string;
    description?: string;
    objectHeaders?: string[];
    objects?: ObjectProperties[];
    properties?: Properties[];
};

type ObjectProperties = {
    properties: PropertyGroup[];
    captions?: string[];
};

export type Problem = {
    property?: string;
    severity?: "error" | "warning" | "deprecation";
    message: string;
    studioMessage?: string;
    url?: string;
    studioUrl?: string;
};

type BaseProps = {
    type: "Image" | "Container" | "RowLayout" | "Text" | "DropZone" | "Selectable" | "Datasource";
    grow?: number;
};

type ContainerProps = BaseProps & {
    type: "Container" | "RowLayout";
    children: PreviewProps[];
    borders?: boolean;
    borderRadius?: number;
    backgroundColor?: string;
    borderWidth?: number;
    padding?: number;
};

type RowLayoutProps = ContainerProps & {
    type: "RowLayout";
    columnSize?: "fixed" | "grow";
};

type TextProps = BaseProps & {
    type: "Text";
    content: string;
    fontSize?: number;
    fontColor?: string;
    bold?: boolean;
    italic?: boolean;
};

type DropZoneProps = BaseProps & {
    type: "DropZone";
    property: object;
    placeholder: string;
    showDataSourceHeader?: boolean;
};

type SelectableProps = BaseProps & {
    type: "Selectable";
    object: object;
    child: PreviewProps;
};

type DatasourceProps = BaseProps & {
    type: "Datasource";
    property: object | null;
    child?: PreviewProps;
};

export type PreviewProps =
    | ContainerProps
    | RowLayoutProps
    | TextProps
    | DropZoneProps
    | SelectableProps
    | DatasourceProps;

// ======================================================================
// Property Filtering
// ======================================================================
// ======================================================================
// Property Filtering
// ======================================================================
export function getProperties(_values: UltimateTabProPreviewProps, defaultProperties: Properties): Properties {
    const hideProperty = (propertyGroups: Properties, key: string): void => {
        propertyGroups.forEach(propertyGroup => {
            if (propertyGroup.properties) {
                propertyGroup.properties = propertyGroup.properties.filter(prop => prop.key !== key);
            }
            if (propertyGroup.propertyGroups) {
                hideProperty(propertyGroup.propertyGroups, key);
            }
        });
    };

    // Hide event handlers based on tab closing setting and tab type
    if (!_values.enableTabClosing || _values.tabType !== "static") {
        hideProperty(defaultProperties, "onTabClose");
    }

    if (!_values.enableTabClosing || _values.tabType !== "dynamic") {
        hideProperty(defaultProperties, "onDynamicTabClose");
    }

    // Hide properties based on Tab Type
    if (_values.tabType === "static") {
        hideProperty(defaultProperties, "dynamicTabsSource");
        hideProperty(defaultProperties, "tabNameAttribute");
        hideProperty(defaultProperties, "tabVisibilityAttribute");
        hideProperty(defaultProperties, "tabIdAttribute");
        hideProperty(defaultProperties, "tabEnabledAttribute");
        hideProperty(defaultProperties, "tabIconAttribute");
        hideProperty(defaultProperties, "tabBadgeAttribute");
        hideProperty(defaultProperties, "tabSortAttribute");
        hideProperty(defaultProperties, "dynamicTabContent");
    } else {
        hideProperty(defaultProperties, "staticTabs");
    }

    // Hide caching and preloading properties if strategy is eager (they only apply to lazy loading)
    if (_values.loadingStrategy !== "lazy") {
        hideProperty(defaultProperties, "showLoadedIndicator");
        hideProperty(defaultProperties, "preloadAdjacentTabs");
        hideProperty(defaultProperties, "maxCachedTabs");
    }

    return defaultProperties;
}

// ======================================================================
// Consistency Checks
// ======================================================================
export function check(_values: UltimateTabProPreviewProps): Problem[] {
    const errors: Problem[] = [];

    if (_values.tabType === "static" && (!_values.staticTabs || _values.staticTabs.length === 0)) {
        errors.push({
            property: "staticTabs",
            severity: "error",
            message: "At least one static tab must be configured"
        });
    }

    if (_values.tabType === "dynamic") {
        if (!_values.dynamicTabsSource) {
            errors.push({
                property: "dynamicTabsSource",
                severity: "error",
                message: "Data source is required for dynamic tabs"
            });
        }
        if (!_values.tabNameAttribute) {
            errors.push({ property: "tabNameAttribute", severity: "error", message: "Tab name attribute is required" });
        }
    }

    if (_values.maxCachedTabs !== null && _values.maxCachedTabs < 1) {
        errors.push({
            property: "maxCachedTabs",
            severity: "warning",
            message: "Max cached tabs should be at least 1"
        });
    }

    if (_values.showTabIcons && _values.tabType === "dynamic" && !_values.tabIconAttribute) {
        errors.push({
            property: "tabIconAttribute",
            severity: "warning",
            message: "Tab icon attribute is recommended when icons are enabled for dynamic tabs"
        });
    }

    return errors;
}

// ======================================================================
// Custom Caption
// ======================================================================
export function getCustomCaption(values: UltimateTabProPreviewProps, _platform: Platform): string {
    const label = values.tabType === "dynamic" ? "Dynamic" : "Static";
    const count = values.tabType === "static" ? values.staticTabs?.length || 0 : "…";
    return `UltimateTabPro [${label}, ${count} tabs]`;
}

// ======================================================================
// Structure Mode Preview
//
// Mirrors design-mode look: each tab page is rendered as a mini tab view
// with a header row (that tab highlighted as active) + a DropZone below.
// All DropZones stay visible so users can drag widgets into any tab.
// ======================================================================
export function getPreview(values: UltimateTabProPreviewProps, isDarkMode: boolean): PreviewProps {
    const bg = isDarkMode ? "#1e1e1e" : "#FFFFFF";
    const headerBg = isDarkMode ? "#2d2d2d" : "#F5F6F6";
    const activeBg = isDarkMode ? "#1e1e1e" : "#FFFFFF";
    const inactBg = isDarkMode ? "#2d2d2d" : "#F5F6F6";
    const textClr = isDarkMode ? "#cccccc" : "#6C717A";
    const actClr = isDarkMode ? "#7ea4ff" : "#264AE5";
    const titleBg = isDarkMode ? "#264AE5" : "#264AE5";
    const titleClr = "#FFFFFF";

    /** Widget title bar — easy click target to open main settings */
    const titleBar: PreviewProps = {
        type: "Container",
        padding: 8,
        borders: false,
        backgroundColor: titleBg,
        children: [
            {
                type: "Text",
                content: "Ultimate Tab Pro",
                bold: true,
                fontSize: 11,
                fontColor: titleClr
            }
        ]
    };

    /** Build a tab header row */
    function headerRow(tabs: any[]): PreviewProps {
        return {
            type: "RowLayout",
            columnSize: "grow",
            padding: 0,
            borders: false,
            backgroundColor: headerBg,
            children: tabs.map(
                (tab: any, i: number): PreviewProps => ({
                    type: "Selectable",
                    object: tab,
                    child: {
                        type: "Container",
                        padding: 8,
                        borders: true,
                        borderWidth: 1,
                        backgroundColor: i === 0 ? activeBg : inactBg,
                        children: [
                            {
                                type: "Text",
                                content: tab.tabName || `Tab ${i + 1}`,
                                bold: i === 0,
                                fontColor: i === 0 ? actClr : textClr,
                                fontSize: 10
                            }
                        ]
                    }
                })
            )
        };
    }

    // ---- Static Tabs ----
    if (values.tabType === "static" && values.staticTabs && values.staticTabs.length > 0) {
        const tabs = values.staticTabs;

        // Each tab gets a Selectable DropZone; clicking a tab header or its body opens that tab's properties
        const tabDropZones: PreviewProps[] = tabs.map(
            (tab: any, index: number): PreviewProps => ({
                type: "Selectable",
                object: tab,
                child: {
                    type: "Container",
                    padding: 0,
                    borders: true,
                    borderWidth: 1,
                    borderRadius: 0,
                    backgroundColor: bg,
                    children: [
                        {
                            type: "Container",
                            padding: 4,
                            borders: true,
                            borderWidth: 1,
                            backgroundColor: headerBg,
                            children: [
                                {
                                    type: "Text",
                                    content: `▸ ${tab.tabName || `Tab ${index + 1}`}`,
                                    bold: true,
                                    fontColor: actClr,
                                    fontSize: 9
                                }
                            ]
                        },
                        {
                            type: "Container",
                            padding: 8,
                            borders: false,
                            backgroundColor: bg,
                            children: [
                                {
                                    type: "DropZone",
                                    property: tab.tabContent,
                                    placeholder: `Drop widgets here for "${tab.tabName || `Tab ${index + 1}`}"`,
                                    grow: 1
                                }
                            ]
                        }
                    ]
                }
            })
        );

        return {
            type: "Container",
            borders: true,
            borderRadius: 4,
            borderWidth: 1,
            padding: 0,
            backgroundColor: bg,
            children: [titleBar, headerRow(tabs), ...tabDropZones]
        };
    }

    // ---- Dynamic Tabs ----
    if (values.tabType === "dynamic") {
        const dynTabs = [{ tabName: "Tab 1" }, { tabName: "Tab 2" }, { tabName: "…" }];

        return {
            type: "Container",
            borders: true,
            borderRadius: 4,
            borderWidth: 1,
            backgroundColor: bg,
            padding: 0,
            children: [
                titleBar,
                headerRow(dynTabs),
                {
                    type: "Container",
                    padding: 8,
                    borders: false,
                    backgroundColor: bg,
                    children: [
                        {
                            type: "DropZone",
                            property: values.dynamicTabContent,
                            placeholder: "Tab page content: Ultimate Tab Pro",
                            grow: 1
                        }
                    ]
                }
            ]
        };
    }

    // ---- Empty ----
    return {
        type: "Container",
        padding: 0,
        borders: true,
        borderRadius: 4,
        backgroundColor: headerBg,
        children: [
            titleBar,
            {
                type: "Container",
                padding: 16,
                borders: false,
                backgroundColor: headerBg,
                children: [
                    {
                        type: "Text",
                        content: "Place tab pages here",
                        fontColor: textClr,
                        fontSize: 10
                    }
                ]
            }
        ]
    };
}
