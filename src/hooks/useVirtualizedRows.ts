import { useVirtualizer, VirtualizerOptions } from "@tanstack/react-virtual";
import { RefObject } from "react";

interface UseVirtualizedRowsProps {
  count: number;
  parentRef: RefObject<HTMLDivElement | null>;
  estimateSize?: number;
  overscan?: number;
}

export function useVirtualizedRows({
  count,
  parentRef,
  estimateSize = 52,
  overscan = 10,
}: UseVirtualizedRowsProps) {
  const rowVirtualizer = useVirtualizer({
    count,
    getScrollElement: () => parentRef.current,
    estimateSize: () => estimateSize,
    overscan,
  });

  return rowVirtualizer;
}
