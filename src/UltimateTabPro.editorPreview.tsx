import { ReactElement, createElement, useState } from "react";
import { UltimateTabProPreviewProps } from "../typings/UltimateTabProProps";

/**
 * Design-mode preview — mirrors the official Mendix Tab Container pattern:
 * - Tab headers in a row at top
 * - Click a tab header to see that tab's content/dropzone
 * - Only the active tab's content is visible
 */
// eslint-disable-next-line react-hooks/rules-of-hooks
export function preview(props: UltimateTabProPreviewProps): ReactElement {
    const [activeIndex, setActiveIndex] = useState(0);

    // ---- Static Tabs ----
    if (props.tabType === "static" && props.staticTabs && props.staticTabs.length > 0) {
        const tabs = props.staticTabs;

        return (
            <div className="dt-preview-root">
                {/* Widget Title Bar */}
                <div className="dt-preview-title-bar">Ultimate Tab Pro</div>
                {/* Tab Header Bar */}
                <div className="dt-preview-header-bar">
                    {tabs.map((tab, index) => (
                        <div
                            key={index}
                            className={`dt-preview-tab-header ${index === activeIndex ? "dt-active" : ""}`}
                            onClick={() => setActiveIndex(index)}
                        >
                            {tab.tabName || `Tab ${index + 1}`}
                        </div>
                    ))}
                </div>

                {/* Tab Content — only show the active tab */}
                <div className="dt-preview-tab-body">
                    {tabs.map((tab, index) => {
                        if (index !== activeIndex) {
                            return null;
                        }
                        const ContentRenderer = tab.tabContent?.renderer;
                        return (
                            <div key={index} className="dt-preview-tab-content">
                                {ContentRenderer ? (
                                    <ContentRenderer caption={`Tab page content: ${tab.tabName || `Tab ${index + 1}`}`}>
                                        <div className="dt-preview-dropzone-inner" />
                                    </ContentRenderer>
                                ) : (
                                    <div className="dt-preview-empty-dropzone">
                                        Tab page content: {tab.tabName || `Tab ${index + 1}`}
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>
            </div>
        );
    }

    // ---- Dynamic Tabs ----
    if (props.tabType === "dynamic") {
        const ContentRenderer = props.dynamicTabContent?.renderer;

        return (
            <div className="dt-preview-root">
                {/* Widget Title Bar */}
                <div className="dt-preview-title-bar">Ultimate Tab Pro</div>
                {/* Tab Header Bar */}
                <div className="dt-preview-header-bar">
                    <div className="dt-preview-tab-header dt-active">Tab 1</div>
                    <div className="dt-preview-tab-header">Tab 2</div>
                    <div className="dt-preview-tab-header dt-dynamic-dots">…</div>
                </div>

                {/* Tab Content */}
                <div className="dt-preview-tab-body">
                    <div className="dt-preview-tab-content">
                        {ContentRenderer ? (
                            <ContentRenderer caption="Tab page content: Ultimate Tab Pro">
                                <div className="dt-preview-dropzone-inner" />
                            </ContentRenderer>
                        ) : (
                            <div className="dt-preview-empty-dropzone">Tab page content: Ultimate Tab Pro</div>
                        )}
                    </div>
                </div>
            </div>
        );
    }

    // ---- No configuration ----
    return (
        <div className="dt-preview-root dt-preview-empty">
            <div className="dt-preview-title-bar">Ultimate Tab Pro</div>
            <div className="dt-preview-empty-message">Place tab pages here</div>
        </div>
    );
}

/**
 * CSS for design-mode preview.
 * Mimics the Mendix official Tab Container appearance.
 */
export function getPreviewCss(): string {
    return `
        .dt-preview-root {
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
            border: 1px solid #CED0D3;
            border-radius: 4px;
            overflow: hidden;
            width: 100%;
        }

        /* ---- Widget Title Bar ---- */
        .dt-preview-title-bar {
            background-color: #264AE5;
            color: #FFFFFF;
            font-size: 12px;
            font-weight: 600;
            padding: 8px 16px;
            letter-spacing: 0.3px;
        }

        /* ---- Tab Header Bar ---- */
        .dt-preview-header-bar {
            display: flex;
            flex-direction: row;
            background-color: #F5F6F6;
            border-bottom: 1px solid #CED0D3;
            min-height: 32px;
        }

        .dt-preview-tab-header {
            padding: 8px 16px;
            font-size: 12px;
            color: #6C717A;
            cursor: pointer;
            border-right: 1px solid #CED0D3;
            border-bottom: 2px solid transparent;
            user-select: none;
            transition: background-color 0.1s, color 0.1s;
            white-space: nowrap;
        }

        .dt-preview-tab-header:hover {
            background-color: #EBEDF0;
            color: #3B4251;
        }

        .dt-preview-tab-header.dt-active {
            background-color: #FFFFFF;
            color: #264AE5;
            font-weight: 600;
            border-bottom-color: #264AE5;
        }

        .dt-preview-tab-header.dt-dynamic-dots {
            font-style: italic;
            color: #AEB1B5;
        }

        /* ---- Tab Content Body ---- */
        .dt-preview-tab-body {
            background-color: #FFFFFF;
            min-height: 80px;
        }

        .dt-preview-tab-content {
            min-height: 60px;
        }

        .dt-preview-dropzone-inner {
            min-height: 60px;
        }

        .dt-preview-empty-dropzone {
            padding: 24px;
            text-align: center;
            color: #AEB1B5;
            font-size: 12px;
            border: 2px dashed #D5D7DA;
            border-radius: 4px;
            margin: 8px;
        }

        /* ---- Empty State ---- */
        .dt-preview-empty {
            border-style: dashed;
            border-color: #D5D7DA;
        }

        .dt-preview-empty-message {
            padding: 24px;
            text-align: center;
            color: #AEB1B5;
            font-size: 12px;
        }
    `;
}
