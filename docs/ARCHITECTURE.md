# Code Architecture

This document explains the reusable component design and custom hooks used in the Inventory Dashboard.

## 1. Reusable Component Design

The project follows a feature-based structure, where components are designed to be decoupled and highly reusable.

### Core Reusable Components

- **InventoryTable (DataGrid)**
  - **Purpose**: A high-performance, virtualized grid for displaying large datasets.
  - **Contracts**: It handles its own data fetching via RTK Query and uses selectors for filtering/sorting.
  - **Decoupling**: It doesn't manage global selection or filter state directly; instead, it uses custom hooks to interface with the Redux store.

- **FiltersPanel**
  - **Purpose**: A sidebar component for managing complex filtering logic.
  - **Contracts**: Communicates with the `filters` slice.
  - **Decoupling**: Uses `useInventoryFilters` hook to abstract away Redux dispatch logic.

- **GlobalBatchActionBar**
  - **Purpose**: A sticky action bar that appears when items are selected.
  - **Contracts**: Accepts a list of selected IDs and provides actions like "Delete" or "Export".
  - **Decoupling**: Uses `useBulkSelection` hook to manage its visibility and actions.

- **StatusBadge** (Implicitly handled in `InventoryRow`)
  - **Purpose**: Standardized display for inventory status (In Stock, Low Stock, etc.).

## 2. Reusable Hooks

Custom hooks are used to encapsulate complex logic, making components cleaner and easier to test.

### Custom Hooks

- **`useInventoryFilters()`**
  - **Purpose**: Centralizes filter management logic.
  - **Why Extracted**: To share filter logic between the `FiltersPanel` and potentially other components (like a mobile filter modal or URL sync).

- **`useBulkSelection(items)`**
  - **Purpose**: Manages multi-select logic, including "Select All" functionality across the virtualized grid.
  - **Why Extracted**: Selection logic is complex when combined with filtering and virtualization. Extracting it ensures consistency between the table and the batch action bar.

- **`useDebouncedValue(value, delay)`**
  - **Purpose**: Prevents rapid state updates during text input.
  - **Why Extracted**: A generic utility used to improve performance of the search filter.

- **`useVirtualizedRows({ count, parentRef })`**
  - **Purpose**: Abstract wrapper for `@tanstack/react-virtual`.
  - **Why Extracted**: To keep the `InventoryTable` component focused on layout rather than the mechanics of virtualization.
