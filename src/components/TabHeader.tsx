import { ReactElement, createElement } from "react";
import { TabHeaderProps } from "../types";
import { buildTabHeaderClass } from "../utils/tabUtils";

/**
 * Individual tab header button.
 * Renders: icon (optional) → name → loaded indicator → spinner → close button
 * Supports disabled state via the tab's `enabled` property.
 */
export function TabHeader({
    tab,
    index,
    isActive,
    isChanging,
    showIcons,
    iconPosition,
    showChangingSpinner,
    showCloseButton,
    showLoadedIndicator,
    badgePosition,
    badgeVariation,
    onClick,
    onClose
}: TabHeaderProps): ReactElement {
    const isDisabled = !tab.enabled;

    return (
        <button
            className={buildTabHeaderClass(isActive, isChanging, isDisabled)}
            role="tab"
            aria-selected={isActive}
            aria-controls={`tabpanel-${tab.id}`}
            aria-disabled={isDisabled}
            tabIndex={isActive ? 0 : -1}
            disabled={isChanging || isDisabled}
            onClick={() => {
                if (!isDisabled) {
                    onClick(index);
                }
            }}
        >
            {showIcons && tab.icon && iconPosition === "left" && (
                <span className={`tab-icon ${tab.icon} pos-left`} aria-hidden="true" />
            )}

            {tab.badge && badgePosition === "left" && (
                <span className={`tab-badge badge-${badgeVariation}`}>{tab.badge}</span>
            )}

            <span className="tab-name">{tab.name}</span>

            {tab.badge && badgePosition === "right" && (
                <span className={`tab-badge badge-${badgeVariation}`}>{tab.badge}</span>
            )}

            {showIcons && tab.icon && iconPosition === "right" && (
                <span className={`tab-icon ${tab.icon} pos-right`} aria-hidden="true" />
            )}

            {showLoadedIndicator && <span className="tab-loaded-indicator" />}
            {showChangingSpinner && isChanging && (
                <span className="tab-changing-indicator">
                    <div className="spinner-small"></div>
                </span>
            )}
            {showCloseButton && (
                <span
                    className="tab-close-btn"
                    role="button"
                    aria-label={`Close ${tab.name}`}
                    onClick={e => onClose(e, tab.id, index)}
                >
                    ×
                </span>
            )}
        </button>
    );
}
