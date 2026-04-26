# 📘 Ultimate Tab Pro - Master Reference Guide

This guide provides an exhaustive breakdown of **every single feature** and property offered by **Ultimate Tab Pro**. Use this to understand exactly how to configure the widget for any use case.

---

## 🏗️ 1. Configuration Tab
*This tab controls the data source and core behavior of the tabs.*

### A. Source Settings
| Property | Type | How to Configure |
| :--- | :--- | :--- |
| **Tab Type** | Enum | `Static`: Fixed tabs defined in the widget. `Dynamic`: Tabs generated from a Mendix list (Database/Microflow). |

### B. Behavior
| Property | Type | How to Configure |
| :--- | :--- | :--- |
| **Strategy** | Enum | `Lazy Loading`: Loads content only when clicked (Best for performance). `Eager Loading`: Loads all tabs instantly. |
| **Default Tab** | Expression | An Integer (0-based) representing which tab should be active. |
| **Preload Adjacent**| Boolean | (Lazy only) Silently loads the next/previous tabs while on the current tab. |
| **Max Cached Tabs** | Integer | (Lazy only) Limit the number of tab contents kept in RAM (0 = unlimited). |

### C. Static Source (When Tab Type = Static)
Configure each tab manually in the **Static Tabs** list:
| Property | Type | Description |
| :--- | :--- | :--- |
| **Tab Name** | Template | The text title shown in the header. |
| **Visibility** | Expression | Boolean to show/hide the tab. |
| **Enabled** | Expression | Boolean to determine if tab is clickable (greyed out). |
| **Tab Content** | Widgets | The UI elements to show inside this tab. |
| **Tab Icon** | Icon | Select a Mendix icon or custom class. |
| **Tab Badge** | Expression | String value for a notification count or label. |
| **Tab ID** | String | Optional unique identifier for CSS/Testing. |

---

### 🚀 D. Tricky Dynamic Source Setup (Pro Guide)
For data-driven tabs, use the **"Shadow Entity Pattern"**.

#### 1. The Domain Model Blueprint
```text
    ┌───────────────────────────┐          ┌───────────────────────────┐
    │         TabItem           │          │         Project           │
    │   (The Widget Source)     │          │    (The Tab Content)      │
    ├───────────────────────────┤          ├───────────────────────────┤
    │ Title (String)            │◄─────────┤ Name (String)             │
    │ IconClass (String) [Opt]  │   1    1 │ Description (String)      │
    │ BadgeText (String) [Opt]  │          │ Budget (Decimal)          │
    │ IsVisible (Boolean)       │          │ StartDate (DateTime)      │
    │ IsEnabled (Boolean) [Opt] │          └───────────────────────────┘
    │ SortOrder (Integer) [Opt] │
    │ InternalID (String)       │
    └─────────────┬─────────────┘
                  │
                  ▼
      (Widget Mapping Points Here)
```

#### 2. Attribute Mapping Table
| Widget Property | Entity Attribute | Purpose |
| :--- | :--- | :--- |
| **Name Attribute** | `TabItem/Title` | The text shown on the tab. |
| **Icon Attribute** | `TabItem/IconClass`| CSS class for the icon (Optional). |
| **Badge Attribute**| `TabItem/BadgeText`| String/Integer for the badge (Optional). |
| **Sort Attribute** | `TabItem/SortOrder`| Numeric value to order tabs (Optional). |
| **Visible Attribute**| `TabItem/IsVisible`| Boolean to hide specific tabs (Optional). |
| **Enabled Attribute**| `TabItem/IsLocked` | Boolean to disable specific tabs (Optional). |
| **ID Attribute** | `TabItem/InternalID`| Unique key for the tab. |


#### 3. How to use the Content Template
1.  Drop a **Data View** inside the "Content Template" area.
2.  Set the Data Source to **Follow Association** -> `TabItem_Project/Project`.
3.  Inside that Data View, drop your project details. **Each tab will automatically show its specific project data.**

---

## ⚡ 2. Events Tab

### A. Actions & Validation
*   **On Change**: Executes *after* a successful tab switch.
*   **Before Change**: Executes *immediately* when a tab is clicked.
*   **Allow Switch**: (Expression) **Crucial.** If this returns `false`, the switch is blocked.

### B. Tab Closing
*   **Enable Tab Closing**: Adds an `X` to headers.
*   **On Close (Static)**: Action when a static tab is closed.
*   **On Close (Dynamic)**: Action when a dynamic tab is closed. **Pro Tip:** Use this to delete the `TabItem` record to remove it from the UI.

---

## 🎨 3. Appearance Tab

### A. Styling & Layout
*   **Style**: Choose from 12+ styles (Pills, Underline, Material, Glass, etc.).
*   **Position**: `Top`, `Bottom`, `Left`, `Right`.
*   **Scroll Mode**: `Scrollbar`, `Navigation Buttons` (Arrows), or `None`.
*   **Loaded Indicator**: (Lazy only) Shows a green dot on tabs already in memory.

### B. Icons & Badges
*   **Show Icons**: Global toggle for icons.
*   **Icon Side**: Position the icon to the `Left` or `Right` of the text.
*   **Badge Side**: Position the badge to the `Left` or `Right` of the text.
*   **Variation**: Theme color for badges (`Danger`, `Success`, etc.).
*   **Loading Spinner**: Shows a spinner during `Before Change` execution.

### C. Spacing (Content Padding)
*   **Top/Right/Bottom/Left**: Pixel values to add padding *inside* the tab panel.

---

## 🛡️ 4. Studio Pro Compatibility
*Ultimate Tab Pro is built to the latest Mendix standards.*

*   **ID Structure**: Uses the standard `deera.ultimatetabpro.UltimateTabPro` 3-part namespace.
*   **ES6 Modules**: Fully compatible with Mendix 10 and Mendix 9.18+.
*   **MPK Generation**: Standardized as [UltimateTabPro.mpk](../Widget/UltimateTabPro.mpk) for clean project management.

---
---
*Ultimate Tab Pro Master Reference v1.3.0*
