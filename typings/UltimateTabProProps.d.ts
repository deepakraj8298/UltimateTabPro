/**
 * This file was generated from UltimateTabPro.xml
 * WARNING: All changes made to this file will be overwritten
 * @author Mendix Widgets Framework Team
 */
import { ComponentType, CSSProperties, ReactNode } from "react";
import { ActionValue, DynamicValue, ListValue, ListActionValue, ListAttributeValue, ListWidgetValue } from "mendix";
import { Big } from "big.js";

export type TabTypeEnum = "static" | "dynamic";

export type LoadingStrategyEnum = "lazy" | "eager";

export interface StaticTabsType {
    tabName: DynamicValue<string>;
    tabVisibility: DynamicValue<boolean>;
    tabEnabled: DynamicValue<boolean>;
    tabContent: ReactNode;
    tabId: string;
    tabIcon: string;
    tabBadge?: DynamicValue<string>;
}

export type TabPositionEnum = "top" | "bottom" | "left" | "right";

export type TabStyleEnum = "default" | "pills" | "underline" | "boxed" | "minimal" | "material" | "glass" | "segmented" | "floating" | "bottom_nav" | "modern_navbar" | "capsule";

export type HeaderScrollModeEnum = "none" | "scrollbar" | "buttons";

export type IconPositionEnum = "left" | "right";

export type BadgePositionEnum = "left" | "right";

export type BadgeVariationEnum = "primary" | "secondary" | "success" | "danger" | "warning" | "info" | "light" | "dark";

export interface StaticTabsPreviewType {
    tabName: string;
    tabVisibility: string;
    tabEnabled: string;
    tabContent: { widgetCount: number; renderer: ComponentType<{ children: ReactNode; caption?: string }> };
    tabId: string;
    tabIcon: string;
    tabBadge: string;
}

export interface UltimateTabProContainerProps {
    name: string;
    class: string;
    style?: CSSProperties;
    tabIndex?: number;
    tabType: TabTypeEnum;
    loadingStrategy: LoadingStrategyEnum;
    defaultActiveTab: DynamicValue<Big>;
    preloadAdjacentTabs: boolean;
    maxCachedTabs: number;
    staticTabs: StaticTabsType[];
    dynamicTabsSource: ListValue;
    tabNameAttribute: ListAttributeValue<string>;
    tabVisibilityAttribute: ListAttributeValue<boolean>;
    tabIdAttribute: ListAttributeValue<string>;
    tabEnabledAttribute?: ListAttributeValue<boolean>;
    tabIconAttribute?: ListAttributeValue<string>;
    tabBadgeAttribute?: ListAttributeValue<string | Big>;
    tabSortAttribute?: ListAttributeValue<Big>;
    dynamicTabContent: ListWidgetValue;
    onTabChange?: ActionValue;
    beforeTabChange?: ActionValue;
    tabChangeAllowedExpression?: DynamicValue<boolean>;
    enableTabClosing: boolean;
    onTabClose?: ActionValue;
    onDynamicTabClose?: ListActionValue;
    tabPosition: TabPositionEnum;
    tabStyle: TabStyleEnum;
    headerScrollMode: HeaderScrollModeEnum;
    showLoadedIndicator: boolean;
    showTabIcons: boolean;
    iconPosition: IconPositionEnum;
    badgePosition: BadgePositionEnum;
    badgeVariation: BadgeVariationEnum;
    showChangingSpinner: boolean;
    contentPaddingTop: number;
    contentPaddingRight: number;
    contentPaddingBottom: number;
    contentPaddingLeft: number;
}

export interface UltimateTabProPreviewProps {
    /**
     * @deprecated Deprecated since version 9.18.0. Please use class property instead.
     */
    className: string;
    class: string;
    style: string;
    styleObject?: CSSProperties;
    readOnly: boolean;
    renderMode?: "design" | "xray" | "structure";
    tabType: TabTypeEnum;
    loadingStrategy: LoadingStrategyEnum;
    defaultActiveTab: string;
    preloadAdjacentTabs: boolean;
    maxCachedTabs: number | null;
    staticTabs: StaticTabsPreviewType[];
    dynamicTabsSource: {} | { caption: string } | { type: string } | null;
    tabNameAttribute: string;
    tabVisibilityAttribute: string;
    tabIdAttribute: string;
    tabEnabledAttribute: string;
    tabIconAttribute: string;
    tabBadgeAttribute: string;
    tabSortAttribute: string;
    dynamicTabContent: { widgetCount: number; renderer: ComponentType<{ children: ReactNode; caption?: string }> };
    onTabChange: {} | null;
    beforeTabChange: {} | null;
    tabChangeAllowedExpression: string;
    enableTabClosing: boolean;
    onTabClose: {} | null;
    onDynamicTabClose: {} | null;
    tabPosition: TabPositionEnum;
    tabStyle: TabStyleEnum;
    headerScrollMode: HeaderScrollModeEnum;
    showLoadedIndicator: boolean;
    showTabIcons: boolean;
    iconPosition: IconPositionEnum;
    badgePosition: BadgePositionEnum;
    badgeVariation: BadgeVariationEnum;
    showChangingSpinner: boolean;
    contentPaddingTop: number | null;
    contentPaddingRight: number | null;
    contentPaddingBottom: number | null;
    contentPaddingLeft: number | null;
}
