# State Logic & Stale Data Handling

This document explains how the application handles rapid state changes to prevent inconsistent or stale data display.

## What is "Stale Data"?

In a dashboard with rapid user interactions (like typing in a search bar or sliding a price range), "stale data" occurs when the UI displays results from a previous state while a new update is still being processed. This can lead to flickering or inconsistent results if multiple updates arrive out of order.

## Implementation: Debounce + Transition

To solve this, we implemented a combination of **Debouncing** and **Memoized Selectors**.

### 1. Debounced Search Input
We use the `useDebouncedValue` hook for the search bar. 
- **How it works**: The local input state updates immediately for a smooth typing experience, but the Redux store (and thus the expensive filtering logic) only updates after the user stops typing for 300ms.
- **Benefit**: Reduces the number of times the filtering selector runs, preventing the UI from lagging during rapid typing.

### 2. Memoized Selectors (`createSelector`)
All filtering and sorting logic is encapsulated in `selectFilteredInventory` using Reselect (via Redux Toolkit).
- **How it works**: The selector only re-computes if the underlying `items` or `filters` state changes. If a user changes a filter that doesn't affect the result, the cached result is returned.
- **Benefit**: Ensures high performance even with 1200+ records.

### 3. Stable Query Keys (RTK Query)
Although filtering is currently client-side for this implementation, the `inventoryApi` uses RTK Query which automatically handles request deduplication and caching.
- **Why it works**: If the same data is requested multiple times, RTK Query returns the cached result instead of making a new network request, ensuring the UI remains stable.

## Why it Works
By combining debouncing (at the edge) with memoization (at the core), we ensure that the "heavy lifting" of filtering only happens when necessary, and the user always sees a consistent view of the data.
