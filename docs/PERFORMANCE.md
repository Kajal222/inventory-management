# Performance Optimization Notes

This document details the strategies used to ensure maximum speed and scalability for the Inventory Dashboard, supporting datasets of 1000+ items.

## 1. Virtualization
We use `@tanstack/react-virtual` to implement row virtualization.
- **Why**: Rendering 1000+ DOM nodes simultaneously causes significant browser lag and high memory usage. 
- **Solution**: Virtualization only renders the rows currently visible in the viewport (plus a small overscan buffer). This keeps the DOM small and interactions (like scrolling) smooth regardless of dataset size.

## 2. Memoization Strategies
- **`useMemo` & `useCallback`**: Used extensively in `InventoryTable` and `FiltersPanel` to prevent unnecessary re-renders of child components.
- **Stable Props**: Row components receive primitive props or stable objects to ensure that virtualization updates don't trigger full re-renders of every row.

## 3. Redux Selector Optimization
- **Reselect (`createSelector`)**: We use memoized selectors to compute the filtered and sorted list. 
- **Benefit**: If the filter state changes (e.g., search query), the selector re-runs. If the user scrolls or interacts with a different part of the app that doesn't touch inventory/filters, the selector returns the cached list instantly.

## 4. Input Debouncing
- The search input is debounced (300ms) to ensure that we don't re-filter the entire 1200+ record set on every single keystroke.

## 5. Event Handler Optimization
- Avoided inline arrow functions in `InventoryRow` render. Handlers are passed down or managed via a single parent listener where possible (though React 18+ handles this better, it's still good practice).

## Bottlenecks Avoided
- **Large DOM Tree**: Avoided by virtualization.
- **Expensive Re-computations**: Avoided by memoized selectors.
- **Main Thread Blocking**: Debouncing prevents the UI from freezing during rapid input.

## Future Improvements for Production
1. **Server-Side Filtering/Pagination**: For datasets exceeding 50,000+ items, client-side filtering becomes a bottleneck. Moving this to the backend with RTK Query pagination would be the next step.
2. **WebWorkers**: Move the filtering/sorting logic to a WebWorker to completely offload the main thread.
3. **Image Optimization**: If rows include product images, use Next.js `Image` component with priority loading for visible rows.
