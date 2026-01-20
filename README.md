# Intelligent Inventory Dashboard

A production-quality Inventory Management Dashboard built with Next.js, Redux Toolkit, and Tailwind CSS. Designed for high performance with virtualized rendering of 1200+ records and complex multi-stage filtering.

## 🚀 Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **State Management**: Redux Toolkit (RTK)
- **Styling**: Tailwind CSS
- **Virtualization**: @tanstack/react-virtual
- **Icons**: Lucide React
- **Utilities**: date-fns, clsx, tailwind-merge

## ✨ Key Features

- **Virtualized Data Grid**: Renders 1200+ records with smooth performance using `@tanstack/react-virtual`.
- **Multi-Stage Filtering**:
  - **Stage 1 (Primary)**: Multi-select Category, Warehouse, and Status.
  - **Stage 2 (Advanced)**: Stock & Price range sliders (inputs), Date-based updates (7d, 30d, 90d).
  - **Stage 3 (Search & Sort)**: Debounced search by Name/SKU and multi-column sorting.
- **Real-time Inventory Actions**:
  - Increase/Decrease Stock
  - Mark as Damaged (Random stock reduction)
  - Restock (Smart restocking based on reorder levels)
- **Automated Status Logic**: Status (In Stock, Low Stock, Out of Stock) updates instantly based on stock levels.
- **Stats Dashboard**: Dynamic summary of total items and stock status counts.
- **Scalable Architecture**: Clean separation of concerns with dedicated slices, selectors, and modular components.

## 🏗️ Architecture Overview

The project follows a scalable folder structure:

- `src/store`: Centralized state management using Redux Toolkit.
  - `slices`: Logic for inventory and filter state.
  - `selectors`: Memoized business logic using `createSelector` to prevent unnecessary re-renders.
- `src/components`: Modular UI components.
  - `InventoryTable`: Handles virtualization and sorting logic.
  - `FiltersPanel`: Complex filtering UI.
- `src/lib`: Mock data generation and shared utilities.
- `src/types`: Centralized TypeScript definitions.

## ⚡ Performance Considerations

1. **Virtualization**: By using `@tanstack/react-virtual`, only the rows currently visible in the viewport are rendered, drastically reducing DOM nodes and improving FPS.
2. **Memoized Selectors**: All filtering and sorting logic is encapsulated in memoized selectors. This ensures that the heavy computation only runs when the relevant state (inventory or filters) changes.
3. **Component Optimization**: Row components are wrapped in `React.memo` to prevent re-renders when unrelated rows or state changes occur.
4. **Tailwind CSS**: Utility-first CSS ensures minimal bundle size and optimized rendering.

## 🛠️ Setup Instructions

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Run the development server**:
   ```bash
   npm run dev
   ```

3. **Build for production**:
   ```bash
   npm run build
   ```

4. **Start production server**:
   ```bash
   npm run start
   ```

## 📝 Folder Structure

```
src/
  app/              # Next.js App Router (Layouts & Pages)
  components/       # React Components (Dashboard specific)
  hooks/            # Custom reusable hooks
  store/            # Redux Store configuration
    slices/         # RTK Slices
    selectors/      # Memoized selectors
  lib/              # Utilities & Mock Data
  types/            # TypeScript Types
```

## 🎯 Follow-up Interview Talking Points

For a deeper dive into the engineering decisions made during this project, please refer to the following documentation:

- **[Architecture & Reusability](./docs/ARCHITECTURE.md)**: Details on component design, custom hooks (`useInventoryFilters`, `useBulkSelection`), and decoupling strategies.
- **[State Logic & Stale Data](./docs/STATE_LOGIC.md)**: Explanation of how we handle rapid filter updates using debouncing and memoization to prevent UI flickering.
- **[Performance & Scalability](./docs/PERFORMANCE.md)**: Technical breakdown of virtualization, selector optimization, and future production improvements.

### Running Tests

This project uses Jest and React Testing Library for unit testing.

```bash
# Run all tests
npm run test

# Run tests in watch mode
npm run test:watch
```
