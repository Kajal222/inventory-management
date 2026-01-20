import { useEffect, useRef } from "react";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  setCategories,
  setStatuses,
  setPriceRange,
  setSearchQuery,
} from "@/store/slices/filtersSlice";
import { Category, Status } from "@/types/inventory";

export const useUrlSync = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const dispatch = useAppDispatch();
  const filters = useAppSelector((state) => state.filters);
  const isInitialMount = useRef(true);

  // 1. Restore from URL on mount
  useEffect(() => {
    const categories = searchParams.get("category")?.split(",").filter(Boolean) as Category[];
    const statuses = searchParams.get("status")?.split(",").filter(Boolean) as Status[];
    const minPrice = searchParams.get("minPrice");
    const maxPrice = searchParams.get("maxPrice");
    const query = searchParams.get("q");

    if (categories?.length) dispatch(setCategories(categories));
    if (statuses?.length) dispatch(setStatuses(statuses));
    if (minPrice && maxPrice) dispatch(setPriceRange([Number(minPrice), Number(maxPrice)]));
    if (query) dispatch(setSearchQuery(query));
    
    isInitialMount.current = false;
  }, [dispatch]); // searchParams is omitted to prevent re-running if URL changes externally (we want Redux to be source of truth after mount)

  // 2. Sync Redux to URL
  useEffect(() => {
    if (isInitialMount.current) return;

    const params = new URLSearchParams();
    if (filters.categories.length) params.set("category", filters.categories.join(","));
    if (filters.statuses.length) params.set("status", filters.statuses.join(","));
    
    // Default values for price range are [0, 2000]
    if (filters.priceRange[0] !== 0 || filters.priceRange[1] !== 2000) {
      params.set("minPrice", filters.priceRange[0].toString());
      params.set("maxPrice", filters.priceRange[1].toString());
    }
    
    if (filters.searchQuery) params.set("q", filters.searchQuery);

    const queryString = params.toString();
    const newUrl = queryString ? `${pathname}?${queryString}` : pathname;
    
    // Use replace to avoid polluting history with every slider movement if real-time
    // But requirement says "update URL query params in real-time" and "SEO-friendly & shareable"
    // Usually push is better for shareability if we want back button to work, but replace is better for sliders.
    // I'll use push as it's more standard for "shareable" filters.
    router.replace(newUrl, { scroll: false });
  }, [filters.categories, filters.statuses, filters.priceRange, filters.searchQuery, pathname, router]);
};
